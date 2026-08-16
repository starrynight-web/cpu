import { Instruction } from "@/types/instruction";
import { PipelineConfig, SimulationTimeline, SimulationTimelineEntry, PipelineStage } from "@/types/pipeline";
import { StallEntry } from "@/types/hazard";

export function schedulePipeline(
  instructions: Instruction[],
  config: PipelineConfig,
  stalls: StallEntry[]
): SimulationTimeline {
  const entries: SimulationTimelineEntry[] = [];
  let currentCycle = 0;
  
  const stages5: PipelineStage[] = ["IF", "ID", "OF", "IE", "W"];
  const stages2: PipelineStage[] = ["FETCH", "EXECUTE"];
  
  const pipelineStages = config.stages === 5 ? stages5 : stages2;

  // Track the earliest available cycle for each stage
  const stageAvailableCycle: Record<string, number> = {};
  pipelineStages.forEach(s => stageAvailableCycle[s] = 0);

  for (let i = 0; i < instructions.length; i++) {
    const inst = instructions[i];
    const entry: SimulationTimelineEntry = {
      instructionId: inst.id,
      instructionText: inst.text,
      cycles: []
    };

    // Find stalls applicable to this instruction
    const applicableStalls = stalls.filter(s => s.instructionId === inst.id);
    let stallCyclesToApply = applicableStalls.reduce((acc, s) => acc + s.cycles, 0);

    // Initial IF starts at max(previous instruction's IF + 1, cycle 0)
    let stageStartCycle = i;
    
    if (i > 0) {
      // The FETCH/IF stage of this instruction can't start until the previous instruction has started
      // In a simple pipeline, it's just cycle `i`
      stageStartCycle = Math.max(i, stageAvailableCycle[pipelineStages[0]]);
    }

    // Process each stage
    for (let stageIdx = 0; stageIdx < pipelineStages.length; stageIdx++) {
      const stage = pipelineStages[stageIdx];
      
      // We must wait until this stage is available in the pipeline hardware
      let cycleToExecute = Math.max(stageStartCycle, stageAvailableCycle[stage]);
      
      // If we are at the stage where stall happens (usually after ID, waiting for operands in OF/IE)
      // For simplicity, we inject stall cycles before the IE stage for data hazards
      // For control hazards, stall usually happens at ID (waiting for branch target)
      if (config.stages === 5 && stage === "ID" && applicableStalls.some(s => s.type === "Control") && stallCyclesToApply > 0) {
         for (let s = 0; s < stallCyclesToApply; s++) {
          entry.cycles[cycleToExecute] = { stage: "STALL", hazard: true };
          cycleToExecute++;
        }
        stallCyclesToApply = 0;
      }
      
      // For data and resource hazards, stall usually happens before IE (waiting for operands or ALU)
      else if (config.stages === 5 && stage === "IE" && stallCyclesToApply > 0) {
        for (let s = 0; s < stallCyclesToApply; s++) {
          entry.cycles[cycleToExecute] = { stage: "STALL", hazard: true };
          cycleToExecute++;
        }
        stallCyclesToApply = 0; // Stalls consumed
      }

      // Record the stage
      entry.cycles[cycleToExecute] = { stage, hazard: false };
      
      // Update hardware availability for the next instruction
      stageAvailableCycle[stage] = cycleToExecute + 1;
      
      // Next stage must start after this stage completes
      stageStartCycle = cycleToExecute + 1;
    }

    entries.push(entry);
    
    if (stageStartCycle > currentCycle) {
      currentCycle = stageStartCycle;
    }
  }

  // Backfill empty slots so array lengths are correct for UI rendering
  for (const entry of entries) {
    for (let i = 0; i < currentCycle; i++) {
      if (!entry.cycles[i]) {
         // Create sparse array or fill with empty
      }
    }
  }

  return {
    entries,
    totalCycles: currentCycle
  };
}

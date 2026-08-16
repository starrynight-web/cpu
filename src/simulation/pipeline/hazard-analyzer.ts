import { Instruction } from "@/types/instruction";
import { Dependency, StallEntry, HazardReport } from "@/types/hazard";
import { PipelineConfig } from "@/types/pipeline";

export function analyzeHazards(
  instructions: Instruction[],
  dependencies: Dependency[],
  config: PipelineConfig
): HazardReport {
  const stalls: StallEntry[] = [];
  let hazardsDetected = 0;

  if (config.stages === 2) {
    // 2-stage pipeline (FETCH -> EXECUTE) typically has simpler stalls or no stalls if EXECUTE completes in 1 cycle
    return { hazardsDetected: 0, stalls: [], dependencies };
  }

  // 5-stage pipeline analysis
  for (const dep of dependencies) {
    const producerIndex = instructions.findIndex(inst => inst.id === dep.producerId);
    const consumerIndex = instructions.findIndex(inst => inst.id === dep.consumerId);
    const distance = consumerIndex - producerIndex;

    if (dep.type === "Data") {
      // RAW
      // Without forwarding, consumer needs producer to finish W stage before ID stage can read.
      // Producer: IF -> ID -> OF -> IE -> W
      // Consumer:       IF -> ID -> OF -> IE -> W
      // Cycle:    1     2     3     4     5
      // If distance is 1 (next instruction), Producer W is at cycle 5. Consumer ID is at cycle 3. 
      // Consumer needs 2 stall cycles.
      // If distance is 2, 1 stall cycle.
      
      let stallCycles = 0;
      if (distance === 1) stallCycles = 2;
      else if (distance === 2) stallCycles = 1;

      if (stallCycles > 0) {
        stalls.push({
          instructionId: dep.consumerId,
          cycles: stallCycles,
          reason: "Read After Write (RAW) dependency",
          type: "RAW",
          relatedInstructionId: dep.producerId,
          dependencyRegister: dep.register
        });
        hazardsDetected++;
      }
    } else if (dep.type === "Anti") {
      // WAR
      // Generally doesn't cause stalls in simple in-order 5-stage pipeline because reads happen in ID/OF, writes in W.
      // The read will naturally happen before the subsequent instruction's write.
      // But we report the dependency!
    } else if (dep.type === "Output") {
      // WAW
      // In a strict in-order 5-stage pipeline with no varying execution times, writes happen in order.
      // Thus, usually no WAW stall.
    }
  }

  // Check Control Hazards
  for (let i = 0; i < instructions.length; i++) {
    if (instructions[i].opcode === "BEQ") {
      // Basic implementation: branch decided in IE stage. 
      // This means the next 2 instructions fetched (IF, ID) might be wrong if branch taken.
      // For presentation purposes, we inject a control hazard stall if a branch is present to demonstrate the concept.
      if (i + 1 < instructions.length) {
        stalls.push({
          instructionId: instructions[i + 1].id,
          cycles: 2,
          reason: "Branch instruction (Control Hazard)",
          type: "Control",
          relatedInstructionId: instructions[i].id
        });
        hazardsDetected++;
      }
    }
  }

  // Check Resource Hazards (Structural)
  // For demonstration, let's assume MULT ties up the ALU for an extra cycle, preventing the next instruction from entering IE.
  for (let i = 0; i < instructions.length; i++) {
    if (instructions[i].opcode === "MULT") {
      if (i + 1 < instructions.length) {
        stalls.push({
          instructionId: instructions[i + 1].id,
          cycles: 1,
          reason: "ALU is busy with MULT (Resource Hazard)",
          type: "Resource",
          relatedInstructionId: instructions[i].id
        });
        hazardsDetected++;
      }
    }
  }

  return { hazardsDetected, stalls, dependencies };
}

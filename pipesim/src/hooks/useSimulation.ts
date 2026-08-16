import { useState, useCallback, useEffect, useRef } from "react";
import { Instruction } from "@/types/instruction";
import { PipelineConfig, SimulationTimeline } from "@/types/pipeline";
import { HazardReport } from "@/types/hazard";
import { parseProgram } from "@/simulation/pipeline/parser";
import { analyzeDependencies } from "@/simulation/pipeline/dependency-analyzer";
import { analyzeHazards } from "@/simulation/pipeline/hazard-analyzer";
import { schedulePipeline } from "@/simulation/pipeline/scheduler";

export function useSimulation(initialCode: string) {
  const [code, setCode] = useState(initialCode);
  const [config, setConfig] = useState<PipelineConfig>({ stages: 5 });
  const [instructions, setInstructions] = useState<Instruction[]>([]);
  const [timeline, setTimeline] = useState<SimulationTimeline | null>(null);
  const [hazardReport, setHazardReport] = useState<HazardReport | null>(null);
  
  const [currentCycle, setCurrentCycle] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1); // 1x, 0.5x, 2x etc.
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Parse and simulate whenever code or config changes
  useEffect(() => {
    const parseResults = parseProgram(code);
    const validInstructions = parseResults.filter(r => r.success && r.instruction).map(r => r.instruction!);
    setInstructions(validInstructions);

    const deps = analyzeDependencies(validInstructions);
    const hazards = analyzeHazards(validInstructions, deps, config);
    setHazardReport(hazards);

    const sched = schedulePipeline(validInstructions, config, hazards.stalls);
    setTimeline(sched);
    
    // Reset simulation state
    setCurrentCycle(0);
    setIsPlaying(false);
  }, [code, config]);

  const step = useCallback(() => {
    setCurrentCycle(prev => {
      if (timeline && prev < timeline.totalCycles) {
        return prev + 1;
      }
      setIsPlaying(false);
      return prev;
    });
  }, [timeline]);

  const reset = useCallback(() => {
    setCurrentCycle(0);
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    if (isPlaying) {
      const intervalMs = 1000 / speed;
      timerRef.current = setInterval(() => {
        setCurrentCycle(prev => {
          if (timeline && prev < timeline.totalCycles) {
            return prev + 1;
          }
          clearInterval(timerRef.current!);
          setIsPlaying(false);
          return prev;
        });
      }, intervalMs);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, speed, timeline]);

  const togglePlay = useCallback(() => {
    if (currentCycle >= (timeline?.totalCycles || 0)) {
       setCurrentCycle(0);
    }
    setIsPlaying(prev => !prev);
  }, [currentCycle, timeline]);

  return {
    code,
    setCode,
    config,
    setConfig,
    instructions,
    timeline,
    hazardReport,
    currentCycle,
    isPlaying,
    speed,
    setSpeed,
    step,
    reset,
    togglePlay,
  };
}

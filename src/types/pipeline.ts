export type PipelineStage = "IF" | "ID" | "OF" | "IE" | "W" | "STALL" | "FETCH" | "EXECUTE";

export interface PipelineConfig {
  stages: 2 | 5;
}

export interface CycleEntry {
  stage: PipelineStage;
  hazard?: boolean; // Whether this cycle was affected by a hazard
}

export interface SimulationTimelineEntry {
  instructionId: string;
  instructionText: string;
  cycles: CycleEntry[]; // Index is cycle number
}

export interface SimulationTimeline {
  entries: SimulationTimelineEntry[];
  totalCycles: number;
}

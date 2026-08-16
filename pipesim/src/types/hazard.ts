export type HazardType = "RAW" | "WAR" | "WAW" | "Resource" | "Control";

export interface Dependency {
  producerId: string;
  consumerId: string;
  register: string;
  type: "Data" | "Anti" | "Output";
}

export interface StallEntry {
  instructionId: string;
  cycles: number;
  reason: string;
  type: HazardType;
  relatedInstructionId?: string; // e.g. the producer
  dependencyRegister?: string;
}

export interface HazardReport {
  hazardsDetected: number;
  stalls: StallEntry[];
  dependencies: Dependency[];
}

export type SupportedOpcode = "ADD" | "SUB" | "MULT" | "LOAD" | "STORE" | "BEQ";

export interface Instruction {
  id: string; // Unique ID for tracking in simulation
  text: string; // Original text, e.g., "ADD R1, R2, R3"
  opcode: SupportedOpcode;
  destinations: string[];
  sources: string[];
  rawArgs: string[];
}

export interface ParseResult {
  success: boolean;
  instruction?: Instruction;
  error?: string;
}

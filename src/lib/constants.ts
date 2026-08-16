export const STAGE_LABELS: Record<string, string> = {
  IF: "Instruction Fetch",
  ID: "Instruction Decode",
  OF: "Operands Fetch",
  IE: "Instruction Execute",
  W: "Write Operand",
  FETCH: "Instruction Fetch",
  EXECUTE: "Instruction Execute",
  STALL: "Stall"
};

export const SUPPORTED_OPCODES = ["ADD", "SUB", "MULT", "LOAD", "STORE", "BEQ"];
export const AVAILABLE_REGISTERS = ["R1", "R2", "R3", "R4", "R5", "R6", "R7", "R0"];

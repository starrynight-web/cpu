export enum AddressingMode {
  Immediate = "Immediate",
  Direct = "Direct",
  Indirect = "Indirect",
  Register = "Register",
  RegisterIndirect = "Register Indirect",
  Displacement = "Displacement",
  Stack = "Stack",
}

export interface AddressingResult {
  instruction: string;
  operand: string;
  effectiveAddress: string;
  memoryReferences: string[];
  explanation: string;
}

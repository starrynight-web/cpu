import { SupportedOpcode } from "@/types/instruction";
import { SUPPORTED_OPCODES, AVAILABLE_REGISTERS } from "./constants";

export function validateInstructionSyntax(text: string): { isValid: boolean; message: string } {
  const trimmed = text.trim();
  if (!trimmed) return { isValid: false, message: "Empty line" };

  const parts = trimmed.split(/\s+/);
  const opcode = parts[0].toUpperCase() as SupportedOpcode;

  if (!SUPPORTED_OPCODES.includes(opcode)) {
    return { isValid: false, message: `Unsupported opcode: ${opcode}. Expected one of: ${SUPPORTED_OPCODES.join(", ")}` };
  }

  // Simplified syntax checking
  const argsPart = trimmed.substring(opcode.length).trim();
  const args = argsPart.split(",").map(a => a.trim());

  for (const arg of args) {
     if (arg.startsWith("R") && !AVAILABLE_REGISTERS.includes(arg)) {
       return { isValid: false, message: `Unknown register: ${arg}` };
     }
  }

  return { isValid: true, message: "Valid" };
}

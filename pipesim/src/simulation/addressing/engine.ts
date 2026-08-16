import { AddressingMode, AddressingResult } from "@/types/addressing";
import { RegisterBank } from "@/types/registers";

export function evaluateAddressing(
  mode: AddressingMode,
  instruction: string,
  operandStr: string,
  registers: RegisterBank,
  memory: Record<string, string>
): AddressingResult {
  let effectiveAddress = "—";
  let operand = "—";
  const memoryReferences: string[] = [];
  let explanation = "";

  switch (mode) {
    case AddressingMode.Immediate:
      operand = operandStr;
      explanation = "The operand is provided directly in the instruction.";
      break;

    case AddressingMode.Direct:
      effectiveAddress = operandStr;
      if (memory[operandStr] !== undefined) {
        operand = memory[operandStr];
        memoryReferences.push(`${operandStr} → ${operand}`);
      } else {
        operand = "Unknown";
        memoryReferences.push(`${operandStr} → ?`);
      }
      explanation = "The instruction contains the memory address of the operand.";
      break;

    case AddressingMode.Indirect:
      const ptr = operandStr;
      if (memory[ptr] !== undefined) {
        effectiveAddress = memory[ptr];
        memoryReferences.push(`${ptr} → ${effectiveAddress}`);
        if (memory[effectiveAddress] !== undefined) {
          operand = memory[effectiveAddress];
          memoryReferences.push(`${effectiveAddress} → ${operand}`);
        } else {
          operand = "Unknown";
          memoryReferences.push(`${effectiveAddress} → ?`);
        }
      } else {
        effectiveAddress = "Unknown";
        operand = "Unknown";
        memoryReferences.push(`${ptr} → ?`);
      }
      explanation = "The instruction contains a memory address, which points to the actual memory address of the operand.";
      break;

    case AddressingMode.Register:
      if (registers[operandStr] !== undefined) {
        operand = registers[operandStr].toString();
      } else {
        operand = "Unknown";
      }
      explanation = "The operand is held in a register specified by the instruction.";
      break;

    case AddressingMode.RegisterIndirect:
      if (registers[operandStr] !== undefined) {
        effectiveAddress = registers[operandStr].toString();
        if (memory[effectiveAddress] !== undefined) {
          operand = memory[effectiveAddress];
          memoryReferences.push(`${effectiveAddress} → ${operand}`);
        } else {
          operand = "Unknown";
          memoryReferences.push(`${effectiveAddress} → ?`);
        }
      } else {
        effectiveAddress = "Unknown";
        operand = "Unknown";
      }
      explanation = "A register contains the memory address of the operand.";
      break;

    case AddressingMode.Displacement:
      // Simplified: format like "offset(R1)"
      const match = operandStr.match(/^(\d+)\((R\d+)\)$/);
      if (match) {
        const offset = parseInt(match[1], 10);
        const reg = match[2];
        if (registers[reg] !== undefined) {
          const base = registers[reg];
          const ea = base + offset;
          effectiveAddress = ea.toString();
          if (memory[ea.toString()] !== undefined) {
            operand = memory[ea.toString()];
            memoryReferences.push(`${ea} → ${operand}`);
          } else {
            operand = "Unknown";
            memoryReferences.push(`${ea} → ?`);
          }
        } else {
          effectiveAddress = "Unknown";
          operand = "Unknown";
        }
      } else {
        effectiveAddress = "Parse Error";
        operand = "Error";
      }
      explanation = "The effective address is calculated by adding a constant displacement to the value in a base/index register.";
      break;

    case AddressingMode.Stack:
      effectiveAddress = "Implicit (Top of Stack)";
      operand = "Popped Value";
      explanation = "The operand is implicitly on the top of the stack.";
      break;
  }

  return {
    instruction,
    operand,
    effectiveAddress,
    memoryReferences,
    explanation,
  };
}

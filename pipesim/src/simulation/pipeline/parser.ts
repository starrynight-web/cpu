import { Instruction, ParseResult, SupportedOpcode } from "@/types/instruction";

let instructionIdCounter = 0;

export function parseInstruction(text: string): ParseResult {
  const trimmed = text.trim();
  if (!trimmed) {
    return { success: false, error: "Empty instruction" };
  }

  const parts = trimmed.split(/\s+/);
  const opcodeStr = parts[0].toUpperCase();

  const supportedOpcodes = ["ADD", "SUB", "MULT", "LOAD", "STORE", "BEQ"];
  if (!supportedOpcodes.includes(opcodeStr)) {
    return { success: false, error: `Unsupported opcode: ${opcodeStr}` };
  }

  const opcode = opcodeStr as SupportedOpcode;
  const argsPart = trimmed.substring(opcode.length).trim();
  const args = argsPart.split(",").map((arg) => arg.trim()).filter((arg) => arg.length > 0);

  const instruction: Instruction = {
    id: `inst-${++instructionIdCounter}`,
    text: trimmed,
    opcode,
    destinations: [],
    sources: [],
    rawArgs: args,
  };

  switch (opcode) {
    case "ADD":
    case "SUB":
    case "MULT":
      if (args.length !== 3) {
        return { success: false, error: `Expected 3 arguments for ${opcode}, e.g. ${opcode} R1, R2, R3` };
      }
      instruction.destinations.push(args[0]);
      instruction.sources.push(args[1], args[2]);
      break;
    case "LOAD":
      if (args.length !== 2) {
        return { success: false, error: `Expected 2 arguments for LOAD, e.g. LOAD R1, 100` };
      }
      instruction.destinations.push(args[0]);
      instruction.sources.push(args[1]);
      break;
    case "STORE":
      if (args.length !== 2) {
        return { success: false, error: `Expected 2 arguments for STORE, e.g. STORE R1, 100` };
      }
      // Assuming STORE R1, Addr writes to Addr, reads from R1
      instruction.destinations.push(args[1]);
      instruction.sources.push(args[0]);
      break;
    case "BEQ":
      if (args.length !== 3) {
        return { success: false, error: `Expected 3 arguments for BEQ, e.g. BEQ R1, R2, TARGET` };
      }
      instruction.sources.push(args[0], args[1]);
      // target is not a data source but a branch target
      break;
  }

  return { success: true, instruction };
}

export function parseProgram(text: string): ParseResult[] {
  const lines = text.split("\n").map((line) => line.trim()).filter((line) => line.length > 0 && !line.startsWith(";"));
  return lines.map(parseInstruction);
}

import { useState, useMemo } from "react";
import { AddressingMode, AddressingResult } from "@/types/addressing";
import { evaluateAddressing } from "@/simulation/addressing/engine";
import { initialRegisters } from "@/simulation/registers/model";

export function useAddressing() {
  const [mode, setMode] = useState<AddressingMode>(AddressingMode.Immediate);
  const [instructionStr, setInstructionStr] = useState("ADD A, 5");
  const [operandStr, setOperandStr] = useState("5");
  
  const [registers, setRegisters] = useState(initialRegisters);
  const [memory, setMemory] = useState<Record<string, string>>({
    "100": "500",
    "200": "700",
    "500": "900",
  });

  const result: AddressingResult = useMemo(() => {
    return evaluateAddressing(mode, instructionStr, operandStr, registers, memory);
  }, [mode, instructionStr, operandStr, registers, memory]);

  const updateRegister = (reg: string, value: number) => {
    setRegisters(prev => ({ ...prev, [reg]: value }));
  };

  const updateMemory = (addr: string, value: string) => {
    setMemory(prev => ({ ...prev, [addr]: value }));
  };

  return {
    mode,
    setMode,
    instructionStr,
    setInstructionStr,
    operandStr,
    setOperandStr,
    registers,
    updateRegister,
    memory,
    updateMemory,
    result,
  };
}

import { RegisterBank, PSWFlags, ControlRegisters } from "@/types/registers";

export const initialRegisters: RegisterBank = {
  R1: 100,
  R2: 200,
  R3: 50,
  R4: 0,
  R5: 0,
  R6: 0,
  R7: 0,
};

export const initialPSW: PSWFlags = {
  sign: false,
  zero: false,
  carry: false,
  equal: false,
  overflow: false,
  interruptEnable: true,
  supervisor: false,
};

export const initialControlRegisters: ControlRegisters = {
  pc: "0040",
  ir: "NOP",
  mar: "0000",
  mbr: "0000",
};

export function updatePSW(result: number, currentPSW: PSWFlags): PSWFlags {
  return {
    ...currentPSW,
    zero: result === 0,
    sign: result < 0,
    // Simplified logic for simulation
  };
}

export interface RegisterBank {
  [key: string]: number; // e.g., R1: 100, R2: 200
}

export interface PSWFlags {
  sign: boolean;
  zero: boolean;
  carry: boolean;
  equal: boolean;
  overflow: boolean;
  interruptEnable: boolean;
  supervisor: boolean;
}

export interface ControlRegisters {
  pc: string; // e.g., "0040"
  ir: string; // e.g., "ADD R1, R2, R3"
  mar: string; // e.g., "1000"
  mbr: string; // e.g., "00AF"
}

export const presets = [
  {
    id: "basic",
    name: "01 Basic Pipeline",
    code: `ADD R1, R2, R3\nSUB R4, R3, R2\nMULT R5, R6, R7`
  },
  {
    id: "raw",
    name: "02 RAW Hazard",
    code: `ADD R1, R2, R3\nSUB R4, R1, R2\nMULT R5, R6, R7`
  },
  {
    id: "extended",
    name: "03 Multiple Dependencies",
    code: `ADD R1, R2, R3\nSUB R4, R1, R2\nMULT R5, R3, R4`
  },
  {
    id: "resource",
    name: "04 Resource Hazard",
    code: `MULT R1, R2, R3\nADD R4, R5, R6\nSUB R7, R8, R9`
  },
  {
    id: "control",
    name: "05 Branch Hazard",
    code: `SUB R1, R2, R3\nBEQ R1, R0, TARGET\nADD R4, R5, R6`
  }
];

import { useState } from "react";
import { initialRegisters, initialPSW, initialControlRegisters } from "@/simulation/registers/model";

export function useRegisters() {
  const [registers, setRegisters] = useState(initialRegisters);
  const [psw, setPsw] = useState(initialPSW);
  const [controlRegs, setControlRegs] = useState(initialControlRegisters);

  const updateRegister = (reg: string, value: number) => {
    setRegisters(prev => ({ ...prev, [reg]: value }));
  };

  const toggleFlag = (flag: keyof typeof psw) => {
    setPsw(prev => ({ ...prev, [flag]: !prev[flag] }));
  };

  const updateControl = (reg: keyof typeof controlRegs, value: string) => {
    setControlRegs(prev => ({ ...prev, [reg]: value }));
  };

  return {
    registers,
    updateRegister,
    psw,
    toggleFlag,
    controlRegs,
    updateControl,
  };
}

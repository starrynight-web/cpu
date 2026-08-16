import React, { useState } from "react";
import { ControlRegisters } from "@/types/registers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export function TraceInstruction({ controlRegs }: { controlRegs: ControlRegisters }) {
  const [step, setStep] = useState(0);

  const steps = [
    { label: "START", desc: "Instruction execution begins" },
    { label: `PC (${controlRegs.pc})`, desc: "Program Counter holds address of next instruction" },
    { label: "Fetch", desc: "Fetch instruction from memory using PC" },
    { label: `IR (${controlRegs.ir})`, desc: "Instruction Register holds fetched instruction" },
    { label: `MAR (${controlRegs.mar})`, desc: "Memory Address Register holds operand address" },
    { label: `MBR (${controlRegs.mbr})`, desc: "Memory Buffer Register holds fetched operand" },
    { label: "Execute", desc: "ALU performs operation" }
  ];

  return (
    <Card className="mt-8 overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Trace Instruction Path</CardTitle>
        <div className="space-x-2">
          <Button variant="outline" size="sm" onClick={() => setStep(0)} disabled={step === 0}>Reset</Button>
          <Button size="sm" onClick={() => setStep(s => Math.min(s + 1, steps.length - 1))} disabled={step === steps.length - 1}>
            {step === 0 ? "Start Trace" : "Next Step"}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center py-4">
          <AnimatePresence>
            {steps.map((s, i) => (
              i <= step && (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center"
                >
                  <div className="px-6 py-3 bg-primary text-primary-foreground font-mono font-bold rounded-md shadow-sm min-w-[200px] text-center">
                    {s.label}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 mb-2">{s.desc}</div>
                  
                  {i < steps.length - 1 && i < step && (
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: 24 }}
                      className="w-px bg-slate-300 dark:bg-slate-600 mb-2 relative"
                    >
                      <div className="absolute -bottom-1 -translate-x-1/2 left-1/2 w-2 h-2 border-b-2 border-r-2 border-slate-300 dark:border-slate-600 rotate-45" />
                    </motion.div>
                  )}
                </motion.div>
              )
            ))}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Play, RotateCcw, ArrowRight, Database, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

export function FetchCycleVisualizer() {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const pcValue = "0x00400000";
  const instructionValue = "ADD R1, R2, R3";
  const instructionHex = "0x012A4020";

  // Sequence of operations
  // 0: Idle
  // 1: PC -> MAR
  // 2: MAR -> Memory (Address Bus), Control Unit asserts Read
  // 3: Memory -> MBR (Data Bus)
  // 4: MBR -> IR
  // 5: PC increment

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && step < 6) {
      timer = setTimeout(() => {
        setStep(s => s + 1);
      }, 1500);
    } else if (step >= 6) {
      setIsPlaying(false);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, step]);

  const reset = () => {
    setStep(0);
    setIsPlaying(false);
  };

  const getRegisterState = (regName: string) => {
    switch (regName) {
      case "PC": return step >= 5 ? "0x00400004" : pcValue;
      case "MAR": return step >= 1 ? pcValue : "0x00000000";
      case "MBR": return step >= 3 ? instructionHex : "0x00000000";
      case "IR": return step >= 4 ? instructionHex : "0x00000000";
      default: return "0x00000000";
    }
  };

  const isActiveNode = (nodes: number[]) => nodes.includes(step);

  return (
    <Card className="glass-card shadow-xl border-none relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500" />
      <CardHeader className="border-b border-border/30 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl flex items-center gap-2">
              <Cpu className="w-5 h-5 text-cyan-500" />
              Instruction Fetch Cycle
            </CardTitle>
            <CardDescription>Visualize the flow of control and status registers</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant={isPlaying ? "destructive" : "default"} size="sm" onClick={() => {
              if (step >= 6) setStep(0);
              setIsPlaying(!isPlaying);
            }}>
              <Play className="w-4 h-4 mr-1" /> {isPlaying ? "Pause" : step >= 6 ? "Restart" : "Animate"}
            </Button>
            <Button variant="outline" size="sm" onClick={reset}>
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6 relative bg-gradient-to-b from-transparent to-slate-50/5 dark:to-slate-900/20">
        
        {/* Status Bar */}
        <div className="mb-8 p-3 rounded-lg bg-background/50 border border-border/50 text-sm font-medium text-center h-12 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-primary font-bold"
            >
              {step === 0 && "Ready to fetch next instruction."}
              {step === 1 && "Step 1: Program Counter (PC) address is moved to the Memory Address Register (MAR)."}
              {step === 2 && "Step 2: Control Unit asserts READ signal. Memory processes the address in MAR."}
              {step === 3 && "Step 3: Memory places the instruction data onto the Data Bus, stored into MBR."}
              {step === 4 && "Step 4: The instruction in MBR is moved to the Instruction Register (IR) for decoding."}
              {step === 5 && "Step 5: Program Counter is incremented to point to the next instruction."}
              {step === 6 && "Fetch cycle complete. Instruction is ready for Decode."}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Visual Diagram */}
        <div className="relative h-96 max-w-4xl mx-auto font-mono text-sm">
          
          {/* CPU Area */}
          <div className="absolute inset-y-4 left-4 right-[40%] border-2 border-dashed border-primary/20 rounded-2xl p-4 bg-primary/5">
            <div className="absolute -top-3 left-4 bg-background px-2 text-xs font-bold text-muted-foreground uppercase">CPU (Control Unit)</div>
            
            {/* PC */}
            <div className={cn("absolute top-8 left-8 p-3 rounded-xl border-2 transition-all w-40 glass", isActiveNode([1, 5]) ? "border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.3)] scale-105" : "border-border/50")}>
              <div className="text-xs text-muted-foreground font-bold mb-1">PC (Program Counter)</div>
              <div className="font-bold text-cyan-500">{getRegisterState("PC")}</div>
            </div>

            {/* MAR */}
            <div className={cn("absolute top-8 right-8 p-3 rounded-xl border-2 transition-all w-40 glass", isActiveNode([1, 2]) ? "border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)] scale-105" : "border-border/50")}>
              <div className="text-xs text-muted-foreground font-bold mb-1">MAR</div>
              <div className="font-bold text-blue-500">{getRegisterState("MAR")}</div>
            </div>

            {/* IR */}
            <div className={cn("absolute bottom-8 left-8 p-3 rounded-xl border-2 transition-all w-40 glass", isActiveNode([4, 5, 6]) ? "border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.3)] scale-105" : "border-border/50")}>
              <div className="text-xs text-muted-foreground font-bold mb-1">IR (Instr. Reg)</div>
              <div className="font-bold text-purple-500 truncate" title={step >= 4 ? `${instructionHex} (${instructionValue})` : ""}>
                {step >= 4 ? instructionValue : getRegisterState("IR")}
              </div>
            </div>

            {/* MBR */}
            <div className={cn("absolute bottom-8 right-8 p-3 rounded-xl border-2 transition-all w-40 glass", isActiveNode([3, 4]) ? "border-teal-500 shadow-[0_0_15px_rgba(20,184,166,0.3)] scale-105" : "border-border/50")}>
              <div className="text-xs text-muted-foreground font-bold mb-1">MBR / MDR</div>
              <div className="font-bold text-teal-500">{getRegisterState("MBR")}</div>
            </div>

            {/* Internal CPU Bus Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: -1 }}>
              {/* PC to MAR */}
              <path d="M 192 64 L 280 64" fill="none" stroke={step === 1 ? "#06b6d4" : "currentColor"} strokeWidth="2" strokeDasharray="4 4" className={cn("transition-colors", step === 1 ? "animate-pulse" : "opacity-20")} />
              {/* MBR to IR */}
              <path d="M 280 270 L 192 270" fill="none" stroke={step === 4 ? "#14b8a6" : "currentColor"} strokeWidth="2" strokeDasharray="4 4" className={cn("transition-colors", step === 4 ? "animate-pulse" : "opacity-20")} />
            </svg>
          </div>

          {/* Main Memory Area */}
          <div className={cn("absolute inset-y-4 right-4 w-1/4 border-2 border-solid rounded-2xl p-4 flex flex-col items-center justify-center transition-all", isActiveNode([2, 3]) ? "border-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.2)] bg-amber-500/5" : "border-border/50 glass")}>
            <Database className={cn("w-12 h-12 mb-4 transition-colors", isActiveNode([2, 3]) ? "text-amber-500" : "text-muted-foreground opacity-50")} />
            <div className="text-lg font-bold text-center mb-2">Main Memory</div>
            <div className={cn("text-xs p-2 rounded bg-background/80 border transition-opacity", step >= 2 ? "opacity-100" : "opacity-0")}>
              <div className="text-muted-foreground mb-1">Address: {pcValue}</div>
              <div className="font-bold text-amber-500">{instructionHex}</div>
            </div>
          </div>

          {/* System Bus Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
            {/* Address Bus: MAR to Memory */}
            <g className={cn("transition-opacity", isActiveNode([2]) ? "opacity-100" : "opacity-20")}>
              <path d="M 520 80 L 640 80 L 640 150" fill="none" stroke="#3b82f6" strokeWidth="4" />
              <polygon points="635,145 645,145 640,155" fill="#3b82f6" />
              <text x="540" y="70" fill="#3b82f6" fontSize="10" fontWeight="bold">Address Bus</text>
            </g>

            {/* Data Bus: Memory to MBR */}
            <g className={cn("transition-opacity", isActiveNode([3]) ? "opacity-100" : "opacity-20")}>
              <path d="M 640 250 L 640 320 L 520 320" fill="none" stroke="#14b8a6" strokeWidth="4" />
              <polygon points="530,315 530,325 520,320" fill="#14b8a6" />
              <text x="540" y="310" fill="#14b8a6" fontSize="10" fontWeight="bold">Data Bus</text>
            </g>
          </svg>

          {/* Floating animated packets */}
          <AnimatePresence>
            {step === 1 && (
              <motion.div initial={{ left: "192px", top: "54px" }} animate={{ left: "280px" }} exit={{ opacity: 0 }} transition={{ duration: 1 }} className="absolute w-4 h-4 bg-cyan-500 rounded-full shadow-[0_0_10px_#06b6d4]" />
            )}
            {step === 2 && (
              <motion.div initial={{ left: "520px", top: "74px" }} animate={{ left: "640px", top: "150px" }} exit={{ opacity: 0 }} transition={{ duration: 1 }} className="absolute w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_10px_#3b82f6]" />
            )}
            {step === 3 && (
              <motion.div initial={{ left: "640px", top: "250px" }} animate={{ left: "520px", top: "314px" }} exit={{ opacity: 0 }} transition={{ duration: 1 }} className="absolute w-4 h-4 bg-teal-500 rounded-full shadow-[0_0_10px_#14b8a6]" />
            )}
            {step === 4 && (
              <motion.div initial={{ left: "280px", top: "260px" }} animate={{ left: "192px" }} exit={{ opacity: 0 }} transition={{ duration: 1 }} className="absolute w-4 h-4 bg-purple-500 rounded-full shadow-[0_0_10px_#a855f7]" />
            )}
          </AnimatePresence>

        </div>
      </CardContent>
    </Card>
  );
}

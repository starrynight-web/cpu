import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StepForward, RotateCcw, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { SectionHero } from "@/components/ui/SectionHero";

interface Inst {
  id: number;
  text: string;
  isBranch?: boolean;
  execCycles: number;
}

const instructionsList: Inst[] = [
  { id: 1, text: "ADD R1, R2", execCycles: 2 },
  { id: 2, text: "SUB R3, R4", execCycles: 1 },
  { id: 3, text: "BEQ TARGET", isBranch: true, execCycles: 1 },
  { id: 4, text: "MULT R5, R6", execCycles: 2 },
  { id: 5, text: "[TARGET] LOAD A", execCycles: 1 },
];

export function TwoStagePipeline() {
  const [cycle, setCycle] = useState(0);
  const [queueIdx, setQueueIdx] = useState(0);
  
  const [fetchStage, setFetchStage] = useState<Inst | null>(null);
  const [buffer, setBuffer] = useState<Inst | null>(null);
  const [execStage, setExecStage] = useState<Inst | null>(null);
  const [execProgress, setExecProgress] = useState(0);
  
  const [completed, setCompleted] = useState<Inst[]>([]);
  const [branchPenalty, setBranchPenalty] = useState(false);

  const handleStep = () => {
    setCycle(c => c + 1);
    setBranchPenalty(false);

    let nextExec = execStage;
    let nextExecProgress = execProgress;
    let nextBuffer = buffer;
    let nextFetch = fetchStage;
    let nextQueueIdx = queueIdx;
    let nextCompleted = [...completed];
    let branchOccurred = false;

    // 1. Process Execute Stage
    if (nextExec) {
      nextExecProgress++;
      if (nextExecProgress >= nextExec.execCycles) {
        // Finished execution
        nextCompleted.push(nextExec);
        
        if (nextExec.isBranch) {
          // Branch taken! Flush buffer and fetch stage!
          branchOccurred = true;
          setBranchPenalty(true);
          nextBuffer = null;
          nextFetch = null;
          nextQueueIdx = 4; // Jump to target instruction (index 4 is LOAD A)
        }
        
        nextExec = null;
        nextExecProgress = 0;
      }
    }

    // 2. Move Buffer to Execute (if exec is free)
    if (!nextExec && nextBuffer && !branchOccurred) {
      nextExec = nextBuffer;
      nextBuffer = null;
      nextExecProgress = 0;
    }

    // 3. Move Fetch to Buffer (if buffer is free)
    if (!nextBuffer && nextFetch && !branchOccurred) {
      nextBuffer = nextFetch;
      nextFetch = null;
    }

    // 4. Fetch new instruction (if fetch is free and we have more instructions)
    if (!nextFetch && nextQueueIdx < instructionsList.length && !branchOccurred) {
      nextFetch = instructionsList[nextQueueIdx];
      nextQueueIdx++;
    }

    setExecStage(nextExec);
    setExecProgress(nextExecProgress);
    setBuffer(nextBuffer);
    setFetchStage(nextFetch);
    setQueueIdx(nextQueueIdx);
    setCompleted(nextCompleted);
  };

  const handleReset = () => {
    setCycle(0);
    setQueueIdx(0);
    setFetchStage(null);
    setBuffer(null);
    setExecStage(null);
    setExecProgress(0);
    setCompleted([]);
    setBranchPenalty(false);
  };

  const isFinished = completed.length >= 4; // ADD, SUB, BEQ, LOAD A

  return (
    <div className="w-full space-y-8">
      <SectionHero
        title="Two-Stage Instruction Pipeline"
        subtitle="Visualize Instruction Prefetch (Fetch Overlap) and the impact of Branch Penalties."
      />

      <Card className="glass-card border-none shadow-xl">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div>
            <CardTitle>Two-Stage Interactive Simulation</CardTitle>
            <CardDescription>Click Step to advance the CPU clock cycle.</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="default" onClick={handleStep} disabled={isFinished} className="font-bold tracking-wide">
              <StepForward className="h-4 w-4 mr-2" />
              Step Clock
            </Button>
            <Button variant="outline" size="icon" onClick={handleReset}>
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center mb-6 px-4">
            <div className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Cycle: <span className="text-primary text-xl ml-2">{cycle}</span></div>
            <AnimatePresence>
              {branchPenalty && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 text-destructive font-bold bg-destructive/10 px-4 py-1.5 rounded-full"
                >
                  <AlertTriangle className="h-4 w-4" />
                  Branch Taken! Pipeline Flushed
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 min-h-[160px]">
            {/* Memory Queue */}
            <div className="bg-slate-100 dark:bg-slate-800/50 p-4 rounded-xl border border-border flex flex-col gap-2 relative overflow-hidden">
              <div className="text-xs font-bold uppercase text-slate-400 mb-2">Memory</div>
              {instructionsList.slice(queueIdx).map((inst, idx) => (
                <div key={inst.id} className="text-xs font-mono text-slate-500 truncate opacity-50">
                  {idx === 0 ? "▶ " : "  "}{inst.text}
                </div>
              ))}
              {queueIdx >= instructionsList.length && <div className="text-xs text-muted-foreground italic">Empty</div>}
            </div>

            {/* Fetch Stage */}
            <div className="bg-blue-50 dark:bg-blue-900/10 p-4 rounded-xl border border-blue-200 dark:border-blue-800 flex flex-col items-center justify-center relative shadow-sm">
              <div className="absolute top-3 left-4 text-xs font-bold uppercase text-blue-500">Stage 1: Fetch</div>
              <AnimatePresence mode="wait">
                {fetchStage ? (
                  <motion.div
                    key={fetchStage.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="mt-4 bg-white dark:bg-slate-900 px-4 py-2 rounded shadow-sm border font-mono font-bold text-sm"
                  >
                    {fetchStage.text}
                  </motion.div>
                ) : (
                  <div className="mt-4 text-xs italic text-muted-foreground">Idle</div>
                )}
              </AnimatePresence>
            </div>

            {/* Buffer */}
            <div className="bg-indigo-50 dark:bg-indigo-900/10 p-4 rounded-xl border border-indigo-200 dark:border-indigo-800 flex flex-col items-center justify-center relative shadow-sm">
              <div className="absolute top-3 left-4 text-xs font-bold uppercase text-indigo-500">Prefetch Buffer</div>
              <AnimatePresence mode="wait">
                {buffer ? (
                  <motion.div
                    key={buffer.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="mt-4 bg-white dark:bg-slate-900 px-4 py-2 rounded shadow-sm border font-mono font-bold text-sm border-indigo-300"
                  >
                    {buffer.text}
                  </motion.div>
                ) : (
                  <div className="mt-4 text-xs italic text-muted-foreground">Empty</div>
                )}
              </AnimatePresence>
            </div>

            {/* Execute Stage */}
            <div className="bg-emerald-50 dark:bg-emerald-900/10 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 flex flex-col items-center justify-center relative shadow-sm">
              <div className="absolute top-3 left-4 text-xs font-bold uppercase text-emerald-500">Stage 2: Execute</div>
              <AnimatePresence mode="wait">
                {execStage ? (
                  <motion.div
                    key={execStage.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="mt-4 bg-white dark:bg-slate-900 px-4 py-2 rounded shadow-sm border font-mono font-bold text-sm w-full text-center relative overflow-hidden"
                  >
                    <div 
                      className="absolute bottom-0 left-0 h-1 bg-emerald-500 transition-all duration-300" 
                      style={{ width: `${(execProgress / execStage.execCycles) * 100}%` }}
                    />
                    {execStage.text}
                  </motion.div>
                ) : (
                  <div className="mt-4 text-xs italic text-muted-foreground">Idle</div>
                )}
              </AnimatePresence>
              {execStage && execStage.execCycles > 1 && (
                <div className="text-[10px] mt-2 text-emerald-600 font-bold">
                  Working: {execProgress}/{execStage.execCycles} cycles
                </div>
              )}
            </div>
          </div>
          
          {/* Completed area */}
          <div className="mt-6 pt-6 border-t border-border flex flex-wrap gap-2">
            <div className="text-xs font-bold uppercase text-muted-foreground w-full mb-1">Completed Instructions</div>
            {completed.length === 0 && <span className="text-sm text-muted-foreground italic">None yet</span>}
            {completed.map((c, idx) => (
              <div key={idx} className="bg-background px-3 py-1 rounded border shadow-sm font-mono text-xs text-emerald-600 dark:text-emerald-400 font-bold">
                {c.text}
              </div>
            ))}
          </div>

        </CardContent>
      </Card>
    </div>
  );
}

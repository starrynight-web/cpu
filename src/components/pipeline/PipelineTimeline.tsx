import React from "react";
import { SimulationTimeline } from "@/types/pipeline";
import { STAGE_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface PipelineTimelineProps {
  timeline: SimulationTimeline | null;
  currentCycle: number;
}

export function PipelineTimeline({ timeline, currentCycle }: PipelineTimelineProps) {
  if (!timeline || timeline.entries.length === 0) {
    return <div className="p-12 text-center text-muted-foreground font-medium">No valid instructions to simulate.</div>;
  }

  const cycles = Array.from({ length: timeline.totalCycles }, (_, i) => i);

  return (
    <div className="overflow-x-auto pb-4 custom-scrollbar">
      <div className="min-w-max px-6 pt-6">
        {/* Header Row */}
        <div className="flex border-b border-border/50 pb-3 mb-4">
          <div className="w-56 font-bold text-[11px] text-muted-foreground uppercase tracking-widest shrink-0">Instruction Flow</div>
          {cycles.map(c => (
            <div key={c} className={cn(
              "w-14 text-center text-xs font-bold shrink-0 transition-all duration-300",
              c === currentCycle ? "text-primary scale-110 drop-shadow-[0_0_8px_rgba(var(--primary),0.5)]" : "text-muted-foreground/60"
            )}>
              T{c + 1}
            </div>
          ))}
        </div>

        {/* Instruction Rows */}
        <div className="space-y-4">
          {timeline.entries.map((entry, idx) => (
            <div key={idx} className="flex items-center h-12 relative group">
              <div className="w-56 font-mono text-sm shrink-0 truncate pr-4 text-foreground font-semibold group-hover:text-primary transition-colors">
                <span className="opacity-40 mr-2 text-xs">{String(idx + 1).padStart(2, '0')}</span>
                {entry.instructionText}
              </div>
              
              <div className="flex relative">
                {/* Connection lines background */}
                <div className="absolute inset-y-1/2 left-4 right-4 h-0.5 bg-border/30 -z-10" />
                
                {cycles.map(c => {
                  const stageObj = entry.cycles[c];
                  const isActive = c < currentCycle;
                  const isCurrent = c === currentCycle;

                  if (!stageObj) {
                    return <div key={c} className="w-14 shrink-0"></div>;
                  }

                  const stageLabel = stageObj.stage;
                  const isStall = stageObj.hazard;

                  return (
                    <div key={c} className="w-14 shrink-0 px-1 relative flex items-center justify-center group/stage">
                      <motion.div 
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center text-xs font-bold transition-all duration-300 shadow-sm border",
                          !isActive && !isCurrent ? "opacity-30 bg-background border-border text-muted-foreground" : "",
                          (isActive || isCurrent) && !isStall ? "glass border-primary/30 text-primary shadow-[0_0_15px_rgba(var(--primary),0.15)] cursor-help" : "",
                          (isActive || isCurrent) && isStall ? "bg-destructive/10 text-destructive border-destructive/30 shadow-[0_0_15px_rgba(var(--destructive),0.15)] cursor-help" : "",
                          isCurrent && "ring-2 ring-primary ring-offset-2 ring-offset-background scale-110 z-10 animate-pulse-glow"
                        )} 
                      >
                        {stageLabel}
                      </motion.div>
                      
                      {/* Premium Interactive Tooltip */}
                      {(isActive || isCurrent) && (
                        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover/stage:opacity-100 group-hover/stage:translate-y-0 translate-y-2 pointer-events-none transition-all duration-300 z-50 min-w-[200px]">
                          <div className="glass-card bg-slate-900/90 dark:bg-slate-100/90 text-slate-50 dark:text-slate-900 p-3 rounded-xl shadow-xl border border-white/10 dark:border-black/10 backdrop-blur-xl relative">
                            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-900/90 dark:bg-slate-100/90 rotate-45 border-r border-b border-white/10 dark:border-black/10" />
                            <div className="text-[10px] uppercase font-bold text-primary dark:text-primary mb-1">
                              Cycle {c + 1}
                            </div>
                            <div className="font-bold text-sm mb-1">{STAGE_LABELS[stageLabel] || stageLabel}</div>
                            <div className="text-xs opacity-80 leading-snug">
                              {isStall ? "Pipeline stalled due to data hazard. Waiting for dependencies to resolve." : `Processing ${entry.instructionText.split(' ')[0]} instruction.`}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

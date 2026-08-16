import React from "react";
import { motion } from "framer-motion";
import { AddressingMode, AddressingResult } from "@/types/addressing";

export function AddressingDiagram({ mode, result }: { mode: AddressingMode; result: AddressingResult }) {
  const itemVariants = {
    hidden: { opacity: 0, y: 15, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
  };

  return (
    <div className="p-8 sm:p-12 bg-transparent rounded-xl font-mono text-sm min-h-[400px] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-slate-200/50 dark:bg-grid-slate-800/50 bg-[size:20px_20px] pointer-events-none opacity-20" />
      
      <motion.div 
        key={mode} 
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.2, delayChildren: 0.1 }}
        className="flex flex-col items-center w-full max-w-lg relative z-10"
      >
        <motion.div variants={itemVariants} className="text-center w-full bg-white dark:bg-slate-900 p-4 rounded-xl shadow-lg border border-slate-200/60 dark:border-slate-700/60 transition-transform hover:scale-[1.02]">
          <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">Instruction</div>
          <div className="text-2xl font-bold text-primary tracking-tight">{result.instruction}</div>
        </motion.div>

        {(mode === AddressingMode.Immediate || mode === AddressingMode.Register) ? (
          <>
            <motion.div variants={itemVariants} className="h-12 w-0.5 bg-gradient-to-b from-primary/50 to-emerald-500/50 relative my-2">
              <div className="absolute -bottom-1.5 -translate-x-1/2 left-1/2 w-3 h-3 border-b-2 border-r-2 border-emerald-500/50 rotate-45" />
            </motion.div>
            
            <motion.div variants={itemVariants} className="text-center w-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 p-5 rounded-xl shadow-[0_0_30px_rgba(16,185,129,0.15)] border border-emerald-200 dark:border-emerald-800/50 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-emerald-500" />
              <div className="text-xs font-bold opacity-70 uppercase tracking-widest mb-2">Operand Found</div>
              <div className="text-4xl font-black">{result.operand}</div>
            </motion.div>
          </>
        ) : (
          <>
            <motion.div variants={itemVariants} className="h-10 w-0.5 bg-gradient-to-b from-slate-300 to-slate-400 dark:from-slate-700 dark:to-slate-600 relative my-1">
               <div className="absolute -bottom-1 -translate-x-1/2 left-1/2 w-2.5 h-2.5 border-b-2 border-r-2 border-slate-400 dark:border-slate-600 rotate-45" />
            </motion.div>
            
            <motion.div variants={itemVariants} className="text-center w-full bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl shadow-md border border-slate-200 dark:border-slate-700">
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">Effective Address</div>
              <div className="text-xl font-bold text-slate-700 dark:text-slate-300">{result.effectiveAddress}</div>
            </motion.div>
            
            {result.memoryReferences.map((ref, idx) => (
              <React.Fragment key={idx}>
                <motion.div variants={itemVariants} className="h-10 w-0.5 bg-gradient-to-b from-slate-400 to-amber-500/50 dark:from-slate-600 dark:to-amber-500/50 relative my-1">
                   <div className="absolute -bottom-1 -translate-x-1/2 left-1/2 w-2.5 h-2.5 border-b-2 border-r-2 border-amber-500/50 rotate-45" />
                </motion.div>
                <motion.div variants={itemVariants} className="text-center w-full bg-amber-50/80 dark:bg-amber-900/10 p-4 rounded-xl shadow-md border border-amber-200/50 dark:border-amber-800/30">
                  <div className="text-xs font-bold text-amber-700/70 dark:text-amber-500/70 uppercase tracking-widest mb-2">Memory Access</div>
                  <div className="text-lg font-bold text-amber-900 dark:text-amber-400 flex items-center justify-center gap-2">
                    <span className="opacity-50 text-sm">MEM[</span>
                    {ref}
                    <span className="opacity-50 text-sm">]</span>
                  </div>
                </motion.div>
              </React.Fragment>
            ))}
            
            <motion.div variants={itemVariants} className="h-12 w-0.5 bg-gradient-to-b from-amber-500/50 to-emerald-500/50 relative my-2">
               <div className="absolute -bottom-1.5 -translate-x-1/2 left-1/2 w-3 h-3 border-b-2 border-r-2 border-emerald-500/50 rotate-45" />
            </motion.div>
            
            <motion.div variants={itemVariants} className="text-center w-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 p-5 rounded-xl shadow-[0_0_30px_rgba(16,185,129,0.15)] border border-emerald-200 dark:border-emerald-800/50 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-emerald-500" />
              <div className="text-xs font-bold opacity-70 uppercase tracking-widest mb-2">Final Operand</div>
              <div className="text-4xl font-black">{result.operand}</div>
            </motion.div>
          </>
        )}
      </motion.div>
    </div>
  );
}

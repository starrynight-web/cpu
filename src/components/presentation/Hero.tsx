import React from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Play, Presentation } from "lucide-react";
import { TypewriterText } from "@/components/ui/TypewriterText";

export function Hero({ onLaunch, onPresentation }: { onLaunch: () => void, onPresentation: () => void }) {
  return (
    <div className="w-full min-h-[90vh] flex flex-col items-center justify-center text-center px-4 relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl"
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full glass border border-primary/20 text-primary text-xs font-bold tracking-[0.2em] uppercase shadow-[0_0_15px_rgba(var(--primary),0.2)]"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Interactive Lab v2.0
        </motion.div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-foreground drop-shadow-sm leading-tight">
          PipelineSim: Architecture <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-400">Explorer</span>
        </h1>
        
        <div className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed font-medium h-24">
          <TypewriterText 
            text="Master Addressing Modes & Pipeline Hazards through real-time interactive simulation." 
            delay={0.6} 
            speed={20} 
          />
        </div>

        {/* Mini Animated Pipeline Hero Element */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="my-14 glass-card rounded-2xl p-6 mx-auto max-w-lg select-none pointer-events-none relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent animate-[translate_3s_linear_infinite] -skew-x-12" />
          <div className="flex flex-col items-center gap-3 font-mono text-sm">
            <div className="flex items-center gap-3 w-full">
              <span className="w-16 font-bold text-primary text-right">Inst 1</span>
              <div className="flex gap-2">
                {['IF', 'ID', 'OF', 'IE', 'W'].map((stage, i) => (
                  <motion.div 
                    key={stage}
                    initial={{ opacity: 0.3 }}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 2, delay: i * 0.4 }}
                    className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center font-bold text-primary shadow-sm"
                  >
                    {stage}
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3 w-full opacity-70">
              <span className="w-16 font-bold text-muted-foreground text-right">Inst 2</span>
              <div className="flex gap-2 ml-12">
                {['IF', 'ID', 'S', 'OF', 'IE'].map((stage, i) => (
                  <div key={i} className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${stage === 'S' ? 'bg-destructive/10 text-destructive border-destructive/20' : 'bg-slate-100 dark:bg-slate-800 text-muted-foreground'}`}>
                    {stage}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button size="lg" onClick={onLaunch} className="w-full sm:w-auto font-bold tracking-wide rounded-xl shadow-lg shadow-primary/25 h-14 px-8 group relative overflow-hidden">
            <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <Play className="mr-2 h-5 w-5" /> Start Simulation
          </Button>
          <Button size="lg" variant="outline" onClick={onPresentation} className="w-full sm:w-auto font-bold tracking-wide rounded-xl glass h-14 px-8 hover:bg-white/40 dark:hover:bg-white/10 transition-colors">
            <Presentation className="mr-2 h-5 w-5" /> Presentation Mode
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}

import React from "react";
import { useRegisters } from "@/hooks/useRegisters";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SectionHero } from "@/components/ui/SectionHero";

import { PSWPanel } from "./PSWPanel";
import { TraceInstruction } from "./TraceInstruction";
import { MMUDiagram } from "@/components/addressing/MMUDiagram";
import { FetchCycleVisualizer } from "./FetchCycleVisualizer";

export function RegisterLab() {
  const { registers, updateRegister, psw, toggleFlag, controlRegs, updateControl } = useRegisters();

  return (
    <div className="w-full relative z-10">
      <SectionHero
        title="Register Organization"
        subtitle="Explore the processor's internal state, user-visible registers, and control registers."
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="glass-card border-none shadow-xl bg-gradient-to-br from-white/50 to-slate-50/10 dark:from-slate-900/50 dark:to-slate-950/10">
          <CardHeader className="pb-4 border-b border-border/30">
            <CardTitle className="text-xl flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              User-Visible Registers
            </CardTitle>
            <CardDescription>General purpose data and address registers</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-2 gap-x-6 gap-y-4 font-mono">
              {Object.entries(registers).map(([name, value]) => (
                <div key={name} className="flex items-center space-x-3 bg-background/40 p-2 rounded-lg border border-border/50 transition-colors hover:border-primary/30">
                  <div className="font-bold w-8 text-primary/70">{name}</div>
                  <Input 
                    type="number" 
                    value={value} 
                    onChange={(e) => updateRegister(name, parseInt(e.target.value) || 0)}
                    className="font-mono bg-transparent border-none shadow-none focus-visible:ring-1 h-8 px-2"
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none shadow-xl bg-gradient-to-bl from-indigo-50/30 to-white/10 dark:from-indigo-950/20 dark:to-slate-950/10">
          <CardHeader className="pb-4 border-b border-border/30">
            <CardTitle className="text-xl flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              Control & Status
            </CardTitle>
            <CardDescription>Registers that control CPU operation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8 pt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono">
              {Object.entries(controlRegs).map(([name, value]) => (
                <div key={name} className="flex items-center space-x-3 bg-indigo-500/5 dark:bg-indigo-500/10 p-2 rounded-lg border border-indigo-500/10">
                  <div className="font-bold w-10 text-indigo-600 dark:text-indigo-400 uppercase text-sm">{name}</div>
                  <Input 
                    value={value} 
                    onChange={(e) => updateControl(name as keyof typeof controlRegs, e.target.value)}
                    className="font-mono text-sm bg-transparent border-none shadow-none focus-visible:ring-1 h-8 px-2"
                  />
                </div>
              ))}
            </div>

            <PSWPanel psw={psw} onToggle={toggleFlag} />
          </CardContent>
        </Card>
      </div>

      <div className="mt-8">
        <FetchCycleVisualizer />
      </div>

      <TraceInstruction controlRegs={controlRegs} />
      
      <MMUDiagram />
    </div>
  );
}

import React from "react";
import { HazardReport } from "@/types/hazard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AlertCircle, AlertTriangle } from "lucide-react";
import { Instruction } from "@/types/instruction";
import { SectionHero } from "@/components/ui/SectionHero";

interface HazardLabProps {
  report: HazardReport | null;
  instructions: Instruction[];
}

export function HazardLab({ report, instructions }: HazardLabProps) {
  if (!report) return null;

  return (
    <div className="w-full relative">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5">
          <Card className="h-full glass-card border-none shadow-xl bg-gradient-to-br from-amber-500/5 to-destructive/5">
            <CardHeader className="pb-4 border-b border-border/30">
              <CardTitle className="flex items-center text-destructive">
                <AlertCircle className="mr-2 h-5 w-5 animate-pulse" />
                Hazard Diagnostics
              </CardTitle>
              <CardDescription className="text-sm font-medium">
                {report.hazardsDetected === 0 
                  ? "✓ Pipeline flows perfectly. No hazards detected." 
                  : `⚠️ ${report.hazardsDetected} pipeline hazard(s) detected.`}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              {report.stalls.map((stall, idx) => {
                const consumer = instructions.find(i => i.id === stall.instructionId);
                const producer = instructions.find(i => i.id === stall.relatedInstructionId);
                
                return (
                  <div key={idx} className="p-4 bg-background/60 backdrop-blur-sm rounded-xl border border-destructive/20 shadow-sm relative overflow-hidden group hover:border-destructive/50 transition-colors">
                    <div className="absolute left-0 inset-y-0 w-1 bg-destructive" />
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1.5 font-bold text-destructive text-sm uppercase tracking-wider">
                        <AlertTriangle className="h-4 w-4" />
                        {stall.type} Hazard
                      </div>
                      <div className="text-xs font-bold px-2 py-1 bg-destructive/10 text-destructive rounded-full">
                        {stall.cycles} STALLS
                      </div>
                    </div>
                    
                    <div className="text-[13px] font-medium mb-4 text-foreground/80">{stall.reason}</div>
                    
                    <div className="space-y-2 font-mono text-[11px] bg-black/5 dark:bg-white/5 p-3 rounded-lg">
                      {producer && (
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground font-semibold uppercase">Producer</span>
                          <span className="text-primary font-bold">{producer.text}</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground font-semibold uppercase">Consumer</span>
                        <span className="text-foreground font-bold">{consumer?.text}</span>
                      </div>
                      {stall.dependencyRegister && (
                        <div className="flex items-center justify-between pt-2 border-t border-border/50 mt-2">
                          <span className="text-muted-foreground font-semibold uppercase">Conflict on</span>
                          <span className="px-2 py-0.5 bg-destructive/20 text-destructive rounded font-black">{stall.dependencyRegister}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              {report.stalls.length === 0 && (
                <div className="text-center p-8 text-emerald-500 font-bold bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                  Ideal sequential execution achieved.
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-7">
          <Card className="h-full glass-card border-none shadow-xl">
            <CardHeader className="pb-4 border-b border-border/30">
              <CardTitle>Dependency Graph</CardTitle>
            </CardHeader>
            <CardContent>
              {instructions.length > 0 ? (
                <div className="space-y-8 py-8 font-mono relative max-w-[300px] mx-auto ml-12 sm:ml-auto">
                  {instructions.map((inst, i) => (
                    <div key={inst.id} className="relative z-10 glass bg-white/80 dark:bg-slate-900/80 p-4 rounded-xl border shadow-sm flex items-center justify-between">
                      <span className="text-primary/50 w-6 font-bold">{i + 1}</span>
                      <span className="font-bold flex-1 text-center text-base tracking-tight">{inst.text}</span>
                    </div>
                  ))}
                  
                  {report.dependencies.map((dep, idx) => {
                    const prodIdx = instructions.findIndex(i => i.id === dep.producerId);
                    const consIdx = instructions.findIndex(i => i.id === dep.consumerId);
                    if (prodIdx === -1 || consIdx === -1) return null;
                    
                    const height = (consIdx - prodIdx) * 88;
                    const top = prodIdx * 88 + 44; 
                    
                    let typeColor = "border-primary text-primary shadow-[0_0_10px_rgba(var(--primary),0.5)]";
                    let bgColor = "bg-primary text-primary-foreground";
                    let typeLabel = "RAW";
                    
                    if (dep.type === "Anti") { 
                      typeColor = "border-amber-500 text-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]"; 
                      bgColor = "bg-amber-500 text-white";
                      typeLabel = "WAR"; 
                    }
                    if (dep.type === "Output") { 
                      typeColor = "border-destructive text-destructive shadow-[0_0_10px_rgba(239,68,68,0.5)]"; 
                      bgColor = "bg-destructive text-white";
                      typeLabel = "WAW"; 
                    }
                    
                    return (
                      <div key={idx} className="absolute left-0 right-0 pointer-events-none z-0 hidden sm:block" style={{ top: `${top}px` }}>
                         <div className={`absolute -left-8 w-8 border-t-2 ${typeColor}`} />
                         <div className={`absolute -left-8 w-0.5 ${bgColor} shadow-lg`} style={{ height: `${height}px` }} />
                         <div className={`absolute -left-8 w-8 border-b-2 ${typeColor}`} style={{ top: `${height}px` }} />
                         
                         <div className={`absolute -left-20 text-[10px] font-bold px-2 py-1 rounded-md ${bgColor} shadow-lg backdrop-blur-md`} style={{ top: `${height / 2}px`, transform: 'translateY(-50%)' }}>
                           {typeLabel} {dep.register}
                         </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center text-muted-foreground p-12 font-medium">Add instructions to generate dependency graph</div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

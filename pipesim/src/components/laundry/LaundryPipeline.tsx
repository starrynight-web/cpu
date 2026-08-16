import React from "react";
import { useLaundry } from "@/hooks/useLaundry";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Play, Pause, RotateCcw, StepForward } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHero } from "@/components/ui/SectionHero";

import { PerformanceComparison } from "./PerformanceComparison";

export function LaundryPipeline() {
  const laundry = useLaundry();
  const stages = ["Wash", "Dry", "Fold"];
  const loads = [1, 2, 3, 4];

  // Logic: Load 1 Wash at cycle 1, Dry at 2, Fold at 3
  // Load 2 Wash at 2, Dry at 3, Fold at 4 ...
  // cycle is 1-indexed for the animation (0 is unstarted)

  return (
    <div className="w-full space-y-8">
      <SectionHero
        title="Instruction Pipelining"
        subtitle="Understand the core concept using the classic laundry analogy."
      />
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div>
            <CardTitle>Pipeline Simulation</CardTitle>
            <CardDescription>Four loads of laundry through a 3-stage pipeline.</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={laundry.togglePlay}>
              {laundry.isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
            <Button variant="outline" size="icon" onClick={laundry.step} disabled={laundry.isPlaying}>
              <StepForward className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={laundry.reset}>
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <div className="min-w-[600px]">
              {/* Header */}
              <div className="flex mb-4">
                <div className="w-24"></div>
                {stages.map(s => (
                  <div key={s} className="flex-1 text-center font-bold text-sm text-slate-500 uppercase tracking-wider">{s}</div>
                ))}
              </div>

              {/* Rows */}
              <div className="space-y-4">
                {loads.map((load, loadIdx) => (
                  <div key={load} className="flex items-center h-12">
                    <div className="w-24 font-medium">Load {load}</div>
                    
                    <div className="flex-1 flex gap-2 relative">
                      {stages.map((stage, stageIdx) => {
                        const requiredCycle = loadIdx + stageIdx + 1;
                        const isDone = laundry.cycle >= requiredCycle;
                        const isCurrent = laundry.cycle === requiredCycle;
                        
                        return (
                          <div 
                            key={stage}
                            className={cn(
                              "flex-1 h-10 rounded transition-all duration-300 flex items-center justify-center text-xs font-bold",
                              isDone ? "bg-primary text-primary-foreground" : "bg-slate-100 dark:bg-slate-800 text-transparent",
                              isCurrent && "ring-2 ring-primary ring-offset-2 ring-offset-background"
                            )}
                          >
                            {isDone && "████"}
                          </div>
                        );
                      })}
                      
                      {/* Arrows between stages */}
                      {stages.map((_, stageIdx) => (
                        stageIdx < stages.length - 1 && (
                          <div key={`arrow-${stageIdx}`} className="absolute top-1/2 -translate-y-1/2 flex items-center justify-center text-muted-foreground z-10" style={{ left: `calc(${(stageIdx + 1) * 33.33}% - 8px)` }}>
                            →
                          </div>
                        )
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="mt-6 flex justify-between items-center text-sm font-medium text-muted-foreground">
            <div>Time step: {laundry.cycle} / 6</div>
            <div>
              {laundry.cycle === 6 ? <span className="text-emerald-600 dark:text-emerald-400">Pipeline Complete!</span> : "Processing..."}
            </div>
          </div>
        </CardContent>
      </Card>

      <PerformanceComparison />
    </div>
  );
}

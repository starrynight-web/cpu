import React from "react";
import { useSimulation } from "@/hooks/useSimulation";
import { InstructionEditor } from "./InstructionEditor";
import { PipelineTimeline } from "./PipelineTimeline";
import { PipelineControls } from "./PipelineControls";
import { PipelineStats } from "./PipelineStats";
import { HazardLab } from "@/components/hazards/HazardLab";
import { presets } from "@/simulation/pipeline/presets";
import { SectionHero } from "@/components/ui/SectionHero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { TypewriterText } from "@/components/ui/TypewriterText";

export function PipelineStudio({ 
  defaultPresetIndex = 0,
  title = "Pipeline Studio",
  subtitle = "Write instructions and observe how they flow through the processor's execution stages.",
  showHazards = true
}: { 
  defaultPresetIndex?: number,
  title?: string,
  subtitle?: string,
  showHazards?: boolean
}) {
  const sim = useSimulation(presets[defaultPresetIndex]?.code || presets[0].code);

  return (
    <div className="w-full relative z-10">
      <SectionHero
        title={title}
        subtitle={subtitle}
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        <div className="lg:col-span-4">
          <InstructionEditor 
            code={sim.code} 
            setCode={sim.setCode} 
            onPresetSelect={sim.setCode} 
          />
        </div>
        
        <div className="lg:col-span-8 flex flex-col gap-6">
          <PipelineControls 
            isPlaying={sim.isPlaying}
            onTogglePlay={sim.togglePlay}
            onStep={sim.step}
            onReset={sim.reset}
            speed={sim.speed}
            onSpeedChange={sim.setSpeed}
            config={sim.config}
            onConfigChange={sim.setConfig}
          />
          
          <Card className="flex-1 glass-card border-none shadow-xl overflow-hidden relative">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />
            <CardHeader className="pb-2 border-b border-border/50">
              <CardTitle className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                <TypewriterText text="Live Execution Matrix" delay={0.5} speed={40} />
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 sm:p-6 bg-gradient-to-b from-transparent to-slate-50/30 dark:to-slate-900/30">
              <PipelineTimeline 
                timeline={sim.timeline} 
                currentCycle={sim.currentCycle} 
              />
              
              <div className="px-6 pb-6 sm:p-0">
                <PipelineStats 
                  instructionCount={sim.instructions.length}
                  totalCycles={sim.timeline?.totalCycles || 0}
                  stagesCount={sim.config.stages}
                  stallsCount={sim.hazardReport?.stalls.reduce((sum, s) => sum + s.cycles, 0) || 0}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      {showHazards && (
        <div className="mt-8">
          <HazardLab report={sim.hazardReport} instructions={sim.instructions} />
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/navigation/Sidebar";
import { PresentationMode } from "@/components/presentation/PresentationMode";
import { Hero } from "@/components/presentation/Hero";
import { Summary } from "@/components/presentation/Summary";
import { AddressingLab } from "@/components/addressing/AddressingLab";
import { RegisterLab } from "@/components/registers/RegisterLab";
import { LaundryPipeline } from "@/components/laundry/LaundryPipeline";
import { PipelineStudio } from "@/components/pipeline/PipelineStudio";
import { TwoStagePipeline } from "@/components/pipeline/TwoStagePipeline";
import { HazardLab } from "@/components/hazards/HazardLab";
import { FiveStageTheory } from "@/components/pipeline/FiveStageTheory";
import { HazardsTheory } from "@/components/hazards/HazardsTheory";
import { usePresentationMode } from "@/hooks/usePresentationMode";
import { Presentation, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useSimulation } from "@/hooks/useSimulation";
import { presets } from "@/simulation/pipeline/presets";

export default function Home() {
  const sections = [
    { id: "hero", label: "Dashboard Hub" },
    { id: "addressing", label: "Addressing Techniques" },
    { id: "registers", label: "Register Organization" },
    { id: "concept", label: "Concept of Pipelining" },
    { id: "pipeline", label: "Instruction Pipelining" },
    { id: "hazards", label: "Pipeline Hazards" },
    { id: "summary", label: "Summary" }
  ];

  const presMode = usePresentationMode(sections.length);
  const [activeSectionId, setActiveSectionId] = useState("hero");

  // Sync presentation mode with dashboard active tab
  React.useEffect(() => {
    if (presMode.isPresentationMode) {
      setActiveSectionId(sections[presMode.currentSection].id);
    }
  }, [presMode.currentSection, presMode.isPresentationMode]);

  // Sync dashboard active tab with presentation mode current section
  const handleNavigate = (id: string) => {
    setActiveSectionId(id);
    const index = sections.findIndex(s => s.id === id);
    if (index !== -1) presMode.setCurrentSection(index);
  };

  const activeIndex = sections.findIndex(s => s.id === activeSectionId);

  // We need a global simulation state for hazards if we split it out of PipelineStudio
  const sim = useSimulation(presets[0].code);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar 
        activeSection={activeSectionId} 
        onNavigate={handleNavigate} 
        isPresentationMode={presMode.isPresentationMode}
      />

      {presMode.isPresentationMode ? (
        <PresentationMode isActive={presMode.isPresentationMode} onExit={() => presMode.togglePresentationMode()}>
          <div className="w-full h-full overflow-y-auto custom-scrollbar p-12">
            {presMode.currentSection === 0 && <Hero onLaunch={() => handleNavigate("addressing")} onPresentation={() => {}} />}
            {presMode.currentSection === 1 && <AddressingLab />}
            {presMode.currentSection === 2 && <RegisterLab />}
            {presMode.currentSection === 3 && (
              <div className="space-y-16">
                <LaundryPipeline />
                <TwoStagePipeline />
              </div>
            )}
            {presMode.currentSection === 4 && (
              <div className="space-y-16">
                <FiveStageTheory />
                <PipelineStudio defaultPresetIndex={0} showHazards={false} />
              </div>
            )}
            {presMode.currentSection === 5 && (
              <div className="space-y-16">
                <HazardsTheory />
                <PipelineStudio 
                  defaultPresetIndex={1} 
                  title="Pipeline Hazards"
                  subtitle="Analyze data, structural, and control dependencies to understand why the pipeline must stall."
                />
              </div>
            )}
            {presMode.currentSection === 6 && <Summary onReset={() => handleNavigate("hero")} />}
          </div>
        </PresentationMode>
      ) : (
        <div className="flex-1 flex flex-col ml-64 relative">
          {/* Top Header */}
          <header className="h-16 border-b border-border/50 glass bg-background/50 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-30">
            <h1 className="text-xl font-bold tracking-tight text-foreground/80">
              {sections[activeIndex]?.label}
            </h1>
            <Button 
              variant="outline" 
              className="glass hover:bg-primary/10 hover:text-primary transition-all rounded-full px-6"
              onClick={presMode.togglePresentationMode}
            >
              <Presentation className="w-4 h-4 mr-2" />
              Enter Presentation
            </Button>
          </header>

          {/* Main Stage Content */}
          <main className="flex-1 overflow-y-auto custom-scrollbar p-8 md:p-12 pb-32">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSectionId}
                initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.3 }}
                className="max-w-7xl mx-auto"
              >
                {activeSectionId === "hero" && <Hero onLaunch={() => handleNavigate("addressing")} onPresentation={presMode.togglePresentationMode} />}
                {activeSectionId === "addressing" && <AddressingLab />}
                {activeSectionId === "registers" && <RegisterLab />}
                {activeSectionId === "concept" && (
                  <div className="space-y-16">
                    <LaundryPipeline />
                    <TwoStagePipeline />
                  </div>
                )}
                {activeSectionId === "pipeline" && (
                  <div className="space-y-24">
                    <FiveStageTheory />
                    <PipelineStudio defaultPresetIndex={0} showHazards={false} />
                  </div>
                )}
                {activeSectionId === "hazards" && (
                  <div className="space-y-24">
                    <HazardsTheory />
                    <PipelineStudio 
                      defaultPresetIndex={1} 
                      title="Pipeline Hazards"
                      subtitle="Analyze data, structural, and control dependencies to understand why the pipeline must stall."
                    />
                  </div>
                )}
                {activeSectionId === "summary" && <Summary onReset={() => handleNavigate("hero")} />}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      )}
    </div>
  );
}

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Cpu, Database, SplitSquareHorizontal } from "lucide-react";

export function HazardsTheory() {
  const hazards = [
    { 
      type: "Resource", 
      alt: "Structural",
      icon: Cpu,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
      desc: "Occurs when two or more instructions that are already in the pipeline need the same resource at the same time. Also known as a structural hazard." 
    },
    { 
      type: "Data", 
      alt: "RAW, WAR, WAW",
      icon: Database,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
      desc: "Occurs when there is a conflict in the access of an operand location. Can cause the program to produce an incorrect result if executed out of order." 
    },
    { 
      type: "Control", 
      alt: "Branch",
      icon: SplitSquareHorizontal,
      color: "text-rose-500",
      bg: "bg-rose-500/10",
      border: "border-rose-500/20",
      desc: "Occurs when the pipeline makes the wrong decision on a branch prediction, bringing instructions into the pipeline that must subsequently be discarded." 
    },
  ];

  return (
    <Card className="glass-card border-none shadow-xl mb-8">
      <CardHeader className="pb-4 border-b border-border/30">
        <CardTitle className="text-xl flex items-center gap-2 text-destructive">
          <AlertTriangle className="w-5 h-5" />
          Pipeline Hazards Theory
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {hazards.map((hazard, idx) => {
            const Icon = hazard.icon;
            return (
              <div key={idx} className={`p-5 rounded-xl border relative overflow-hidden transition-all hover:-translate-y-1 ${hazard.bg} ${hazard.border}`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`p-2 rounded-lg bg-background shadow-sm ${hazard.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`font-black text-lg ${hazard.color}`}>{hazard.type}</h3>
                    <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{hazard.alt}</div>
                  </div>
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed font-medium">
                  {hazard.desc}
                </p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

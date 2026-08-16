import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Layers } from "lucide-react";

export function FiveStageTheory() {
  const stages = [
    { abbr: "IF", name: "Instruction Fetch", desc: "Read the next expected instruction into a buffer." },
    { abbr: "ID", name: "Instruction Decode", desc: "Determine the opcode and the operand specifiers." },
    { abbr: "OF", name: "Operands Fetch", desc: "Fetch each operand from memory. Operands in registers need not be fetched." },
    { abbr: "IE", name: "Instruction Execute", desc: "Perform the indicated operation and store the result, if any, in the specified destination operand location." },
    { abbr: "WO", name: "Write Operand", desc: "Store the result in memory." },
  ];

  return (
    <Card className="glass-card border-none shadow-xl mb-8">
      <CardHeader className="pb-4 border-b border-border/30">
        <CardTitle className="text-xl flex items-center gap-2">
          <Layers className="w-5 h-5 text-primary" />
          5 Stages of Instruction Processing
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {stages.map((stage, idx) => (
            <div key={idx} className="bg-background/40 p-4 rounded-xl border border-border/50 relative overflow-hidden group hover:border-primary/50 transition-colors">
              <div className="absolute top-0 right-0 p-2 opacity-10 font-black text-4xl pointer-events-none group-hover:scale-110 transition-transform">
                {stage.abbr}
              </div>
              <div className="font-bold text-primary mb-1 flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-0.5 rounded text-xs">{stage.abbr}</span>
              </div>
              <div className="font-bold text-foreground mb-2">{stage.name}</div>
              <div className="text-sm text-muted-foreground leading-relaxed">{stage.desc}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

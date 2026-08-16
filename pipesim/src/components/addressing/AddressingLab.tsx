import React from "react";
import { useAddressing } from "@/hooks/useAddressing";
import { AddressingMode } from "@/types/addressing";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SectionHero } from "@/components/ui/SectionHero";
import { AddressingDiagram } from "./AddressingDiagram";

export function AddressingLab() {
  const addressing = useAddressing();

  const handleModeChange = (val: string) => {
    addressing.setMode(val as AddressingMode);
    // Reset inputs slightly based on mode to make sense
    if (val === AddressingMode.Immediate) {
      addressing.setInstructionStr("ADD A, 5");
      addressing.setOperandStr("5");
    } else if (val === AddressingMode.Direct) {
      addressing.setInstructionStr("LOAD A, 100");
      addressing.setOperandStr("100");
    } else if (val === AddressingMode.Indirect) {
      addressing.setInstructionStr("LOAD A, (100)");
      addressing.setOperandStr("100");
    } else if (val === AddressingMode.Register) {
      addressing.setInstructionStr("ADD A, R1");
      addressing.setOperandStr("R1");
    } else if (val === AddressingMode.RegisterIndirect) {
      addressing.setInstructionStr("LOAD A, (R1)");
      addressing.setOperandStr("R1");
    } else if (val === AddressingMode.Displacement) {
      addressing.setInstructionStr("LOAD A, 100(R2)");
      addressing.setOperandStr("100(R2)");
    } else if (val === AddressingMode.Stack) {
      addressing.setInstructionStr("POP A");
      addressing.setOperandStr("");
    }
  };

  return (
    <div className="w-full relative z-10">
      <SectionHero
        title="Addressing Techniques"
        subtitle="Explore how the processor specifies data operands and calculates effective addresses."
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
          <Card className="glass-card border-none shadow-xl">
            <CardHeader className="pb-3 border-b border-border/50">
              <CardTitle className="text-xl">Configuration</CardTitle>
              <CardDescription>Select mode and define the instruction.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5 pt-5">
              <div className="space-y-2">
                <Label className="text-muted-foreground font-semibold uppercase tracking-wider text-xs">Addressing Mode</Label>
                <Select value={addressing.mode} onValueChange={(val) => { if (val) handleModeChange(val); }}>
                  <SelectTrigger className="bg-background/50 h-12 rounded-xl">
                    <SelectValue placeholder="Select a mode" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(AddressingMode).map(m => (
                      <SelectItem key={m} value={m} className="font-medium">{m}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-muted-foreground font-semibold uppercase tracking-wider text-xs">Instruction String</Label>
                <Input 
                  value={addressing.instructionStr} 
                  onChange={(e) => addressing.setInstructionStr(e.target.value)} 
                  className="bg-background/50 h-12 font-mono text-primary font-bold rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-muted-foreground font-semibold uppercase tracking-wider text-xs">Raw Operand Target</Label>
                <Input 
                  value={addressing.operandStr} 
                  onChange={(e) => addressing.setOperandStr(e.target.value)} 
                  disabled={addressing.mode === AddressingMode.Stack}
                  className="bg-background/50 h-12 font-mono rounded-xl"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none shadow-lg bg-primary/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg text-primary flex items-center gap-2">
                <span className="w-1.5 h-6 bg-primary rounded-full" />
                Explanation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[15px] font-medium text-foreground leading-relaxed">
                {addressing.result.explanation}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-8">
          <Card className="h-full glass-card border-none shadow-xl flex flex-col overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary/50 to-indigo-500/50" />
            <CardHeader className="pb-4">
              <CardTitle>Simulation Engine</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 p-0 sm:p-6 sm:pt-0">
              <AddressingDiagram mode={addressing.mode} result={addressing.result} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

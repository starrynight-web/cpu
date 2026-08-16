import React from "react";
import { Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { presets } from "@/simulation/pipeline/presets";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface InstructionEditorProps {
  code: string;
  setCode: (code: string) => void;
  onPresetSelect: (presetCode: string) => void;
}

export function InstructionEditor({ code, setCode, onPresetSelect }: InstructionEditorProps) {
  const handlePresetSelect = (index: string | null) => {
    if (index) {
      onPresetSelect(presets[parseInt(index)].code);
    }
  };

  return (
    <Card className="h-full flex flex-col glass-card border-none shadow-xl">
      <CardHeader className="pb-3 border-b border-border/50">
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary" />
            Instructions
          </CardTitle>
          <div className="flex gap-2">
            <Select onValueChange={handlePresetSelect}>
              <SelectTrigger className="w-[110px] h-8 text-xs bg-background/50 border-primary/20">
                <SelectValue placeholder="Presets" />
              </SelectTrigger>
              <SelectContent>
                {presets.map((p, i) => (
                  <SelectItem key={i} value={i.toString()} className="text-xs font-medium">
                    {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" onClick={() => setCode("")} className="h-8 text-xs border-destructive/30 text-destructive hover:bg-destructive/10">
              <Trash2 className="h-3 w-3 mr-1" /> Clear
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col p-0">
        <div className="flex-1 relative">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="absolute inset-0 w-full h-full p-6 font-mono text-[13px] leading-relaxed resize-none bg-background/30 focus:outline-none focus:ring-2 focus:ring-primary/20 border-none transition-all"
            spellCheck={false}
            placeholder="; Write your assembly here...&#10;ADD R1, R2, R3&#10;SUB R4, R1, R2"
          />
        </div>
        <div className="p-3 bg-slate-100/50 dark:bg-slate-900/50 border-t border-border/50 text-[11px] text-muted-foreground flex justify-between items-center rounded-b-xl">
          <span>{code.split('\n').filter(l => l.trim() && !l.trim().startsWith(';')).length} valid instructions</span>
          <span className="font-mono">ISA: ADD, SUB, MULT, DIV, LD, ST, BEQ</span>
        </div>
      </CardContent>
    </Card>
  );
}

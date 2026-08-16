import React from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, StepForward, RotateCcw } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PipelineConfig } from "@/types/pipeline";

interface PipelineControlsProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  onStep: () => void;
  onReset: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  config: PipelineConfig;
  onConfigChange: (config: PipelineConfig) => void;
}

export function PipelineControls({
  isPlaying, onTogglePlay, onStep, onReset, speed, onSpeedChange, config, onConfigChange
}: PipelineControlsProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-6 p-4 glass-card rounded-2xl border-none shadow-lg">
      <div className="flex items-center gap-3">
        <Button 
          onClick={onTogglePlay} 
          variant={isPlaying ? "destructive" : "default"} 
          className="w-32 rounded-xl shadow-md transition-transform hover:scale-105 font-bold"
        >
          {isPlaying ? <><Pause className="mr-2 h-4 w-4" /> Pause</> : <><Play className="mr-2 h-4 w-4" /> Run</>}
        </Button>
        <Button onClick={onStep} variant="outline" disabled={isPlaying} className="rounded-xl glass hover:bg-primary/10 transition-colors">
          <StepForward className="mr-2 h-4 w-4" /> Step
        </Button>
        <Button onClick={onReset} variant="outline" size="icon" className="rounded-xl glass hover:bg-destructive/10 hover:text-destructive transition-colors">
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3 bg-background/40 p-1.5 rounded-xl border border-border/50">
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest pl-2">Speed</span>
          <Select value={speed.toString()} onValueChange={v => { if (v) onSpeedChange(parseFloat(v)); }}>
            <SelectTrigger className="w-24 h-8 bg-transparent border-none focus:ring-0 shadow-none text-sm font-bold">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0.5">0.5×</SelectItem>
              <SelectItem value="1">1.0×</SelectItem>
              <SelectItem value="1.5">1.5×</SelectItem>
              <SelectItem value="2">2.0×</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-3 bg-background/40 p-1.5 rounded-xl border border-border/50">
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest pl-2">Config</span>
          <Select value={config.stages.toString()} onValueChange={v => { if (v) onConfigChange({ stages: parseInt(v) as 2 | 5 }); }}>
            <SelectTrigger className="w-28 h-8 bg-transparent border-none focus:ring-0 shadow-none text-sm font-bold">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2">2-Stage</SelectItem>
              <SelectItem value="5">5-Stage</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}

import React from "react";

interface PipelineStatsProps {
  instructionCount: number;
  totalCycles: number;
  stagesCount: number;
  stallsCount: number;
}

export function PipelineStats({ instructionCount, totalCycles, stagesCount, stallsCount }: PipelineStatsProps) {
  const throughput = totalCycles > 0 ? (instructionCount / totalCycles).toFixed(2) : "—";
  
  const stats = [
    { label: "INSTRUCTIONS", value: instructionCount },
    { label: "CYCLES", value: totalCycles },
    { label: "PIPELINE STAGES", value: stagesCount },
    { label: "STALLS", value: stallsCount },
    { label: "THROUGHPUT", value: throughput }
  ];

  return (
    <div className="flex flex-wrap gap-6 mt-6 pt-6 border-t">
      {stats.map(s => (
        <div key={s.label} className="flex flex-col">
          <span className="text-[10px] font-bold tracking-wider text-muted-foreground mb-1">{s.label}</span>
          <span className="text-xl font-mono font-bold">{s.value}</span>
        </div>
      ))}
    </div>
  );
}

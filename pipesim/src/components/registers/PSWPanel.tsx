import React from "react";
import { PSWFlags } from "@/types/registers";
import { cn } from "@/lib/utils";

interface PSWPanelProps {
  psw: PSWFlags;
  onToggle: (flag: keyof PSWFlags) => void;
}

export function PSWPanel({ psw, onToggle }: PSWPanelProps) {
  const flags = [
    { key: "sign", label: "S", name: "SIGN" },
    { key: "zero", label: "Z", name: "ZERO" },
    { key: "carry", label: "C", name: "CARRY" },
    { key: "equal", label: "E", name: "EQUAL" },
    { key: "overflow", label: "O", name: "OVERFLOW" },
  ];

  return (
    <div className="p-5 bg-background/50 rounded-xl border border-border/50 shadow-inner">
      <div className="text-xs font-bold mb-4 text-muted-foreground tracking-widest uppercase flex items-center justify-between">
        <span>Program Status Word (PSW)</span>
        <span className="opacity-50 text-[10px]">Click to toggle</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {flags.map(f => {
          const isActive = psw[f.key as keyof PSWFlags];
          return (
            <button
              key={f.key}
              onClick={() => onToggle(f.key as keyof PSWFlags)}
              className={cn(
                "flex items-center justify-between p-2.5 rounded-lg border transition-all duration-300 focus:outline-none",
                isActive 
                  ? "bg-primary/10 border-primary/30 shadow-[0_0_15px_rgba(var(--primary),0.1)]" 
                  : "bg-background border-border hover:bg-muted/50"
              )}
            >
              <span className={cn(
                "text-[11px] uppercase font-semibold tracking-wider",
                isActive ? "text-primary" : "text-muted-foreground"
              )}>
                {f.name}
              </span>
              <div className="flex items-center gap-2">
                <span className={cn("font-mono font-bold text-xs opacity-50")}>{f.label}</span>
                <div className={cn(
                  "w-2.5 h-2.5 rounded-full transition-all duration-300",
                  isActive ? "bg-primary shadow-[0_0_8px_rgba(var(--primary),0.8)] scale-110" : "bg-slate-300 dark:bg-slate-700"
                )} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

import React from "react";
import { cn } from "@/lib/utils";

interface ChapterProgressProps {
  currentSection: number;
  totalSections: number;
  labels: string[];
  isPresentationMode: boolean;
}

export function ChapterProgress({ currentSection, totalSections, labels, isPresentationMode }: ChapterProgressProps) {
  if (isPresentationMode) {
    return (
      <div className="fixed bottom-6 right-6 text-xl font-bold opacity-30 pointer-events-none z-50">
        {String(currentSection + 1).padStart(2, "0")} / {String(totalSections).padStart(2, "0")}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center space-x-4 my-8">
      {labels.map((label, index) => (
        <React.Fragment key={index}>
          <div className="flex flex-col items-center">
            <span className={cn(
              "text-lg font-bold mb-1 transition-colors",
              index === currentSection ? "text-primary" : "text-muted-foreground"
            )}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className={cn(
              "text-xs font-medium uppercase tracking-wider",
              index === currentSection ? "text-foreground" : "text-muted-foreground/50"
            )}>
              {label}
            </span>
          </div>
          {index < labels.length - 1 && (
            <div className={cn(
              "h-[2px] w-12",
              index < currentSection ? "bg-primary" : "bg-muted"
            )} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

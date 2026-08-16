import React from "react";
import { cn } from "@/lib/utils";

interface NavbarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  isPresentationMode: boolean;
  onTogglePresentation: () => void;
}

export function Navbar({ activeSection, onNavigate, isPresentationMode, onTogglePresentation }: NavbarProps) {
  const sections = [
    { id: "hero", label: "PIPE•SIM" },
    { id: "addressing", label: "Addressing" },
    { id: "registers", label: "Registers" },
    { id: "pipeline", label: "Pipeline" },
    { id: "hazards", label: "Hazards" }
  ];

  if (isPresentationMode) {
    return null; // Hide navbar in presentation mode
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between">
        <nav className="flex items-center gap-6 text-sm font-medium">
          {sections.map((s, i) => (
            <button
              key={s.id}
              onClick={() => onNavigate(s.id)}
              className={cn(
                "transition-colors hover:text-foreground/80",
                i === 0 ? "font-bold tracking-tight text-primary mr-4" : "",
                activeSection === s.id ? "text-foreground" : "text-foreground/60"
              )}
            >
              {s.label}
            </button>
          ))}
        </nav>
        <button
          onClick={onTogglePresentation}
          className="text-sm font-medium text-foreground/60 transition-colors hover:text-foreground"
        >
          Presentation Mode
        </button>
      </div>
    </header>
  );
}

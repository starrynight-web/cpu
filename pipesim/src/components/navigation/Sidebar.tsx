import React from "react";
import { cn } from "@/lib/utils";
import { BookOpen, Cpu, Layers, GitBranch, AlertTriangle, LayoutDashboard, Flag } from "lucide-react";
import { motion } from "framer-motion";

interface SidebarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  isPresentationMode: boolean;
}

export function Sidebar({ activeSection, onNavigate, isPresentationMode }: SidebarProps) {
  if (isPresentationMode) return null;

  const menuItems = [
    { id: "hero", label: "Dashboard Hub", icon: LayoutDashboard },
    { id: "addressing", label: "Addressing Techniques", icon: BookOpen },
    { id: "registers", label: "Register Organization", icon: Cpu },
    { id: "concept", label: "Concept of Pipelining", icon: GitBranch },
    { id: "pipeline", label: "Instruction Pipelining", icon: Layers },
    { id: "hazards", label: "Pipeline Hazards", icon: AlertTriangle },
    { id: "summary", label: "Lecture Summary", icon: Flag }
  ];

  return (
    <aside className="fixed inset-y-0 left-0 w-64 glass-card border-r border-border/50 bg-background/50 backdrop-blur-2xl flex flex-col z-40">
      <div className="h-16 flex items-center px-6 border-b border-border/50">
        <div className="flex items-center gap-2 text-primary font-black tracking-widest text-lg">
          <Cpu className="w-5 h-5 animate-pulse" />
          PIPE•SIM
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1 custom-scrollbar">
        <div className="px-3 mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground/60">
          Lecture Modules
        </div>
        {menuItems.map((item) => {
          const isActive = activeSection === item.id;
          const Icon = item.icon;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all relative group",
                isActive 
                  ? "text-primary bg-primary/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]" 
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              )}
            >
              {isActive && (
                <motion.div 
                  layoutId="active-sidebar-indicator"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-primary rounded-r-full"
                />
              )}
              <Icon className={cn("w-4 h-4", isActive ? "text-primary" : "opacity-70 group-hover:opacity-100")} />
              {item.label}
            </button>
          );
        })}
      </div>
      
      <div className="p-4 border-t border-border/50">
        <div className="glass bg-white/5 p-4 rounded-xl border border-white/5 text-xs text-center text-muted-foreground">
          Advanced Processor Architecture
          <div className="font-bold text-foreground mt-1">Lecture 05 Lab</div>
        </div>
      </div>
    </aside>
  );
}

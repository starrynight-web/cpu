import React, { useEffect } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface PresentationModeProps {
  isActive: boolean;
  onExit: () => void;
  children: React.ReactNode;
}

export function PresentationMode({ isActive, onExit, children }: PresentationModeProps) {
  useEffect(() => {
    if (isActive) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isActive]);

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background flex flex-col items-center justify-center overflow-y-auto"
        >
          <div className="absolute top-4 right-4">
            <button
              onClick={onExit}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-3 py-1 rounded-md bg-muted/50"
            >
              Exit Presentation (Esc)
            </button>
          </div>
          <div className="w-full max-w-6xl p-8 flex flex-col items-center justify-center min-h-screen">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { useState, useEffect, useCallback } from "react";

export function usePresentationMode(totalSections: number) {
  const [isPresentationMode, setIsPresentationMode] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);

  const nextSection = useCallback(() => {
    setCurrentSection(prev => Math.min(prev + 1, totalSections - 1));
  }, [totalSections]);

  const prevSection = useCallback(() => {
    setCurrentSection(prev => Math.max(prev - 1, 0));
  }, []);

  const togglePresentationMode = useCallback(() => {
    setIsPresentationMode(prev => !prev);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key) {
        case "ArrowRight":
          nextSection();
          break;
        case "ArrowLeft":
          prevSection();
          break;
        case "p":
        case "P":
          togglePresentationMode();
          break;
        case "Escape":
          setIsPresentationMode(false);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSection, prevSection, togglePresentationMode]);

  return {
    isPresentationMode,
    togglePresentationMode,
    currentSection,
    setCurrentSection,
    nextSection,
    prevSection,
  };
}

import { useState, useCallback, useRef, useEffect } from "react";

export function useLaundry() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [cycle, setCycle] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const totalCycles = 10; // e.g., to finish 4 loads in 3 stages pipelined

  const step = useCallback(() => {
    setCycle(prev => Math.min(prev + 1, totalCycles));
  }, []);

  const reset = useCallback(() => {
    setCycle(0);
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (cycle >= totalCycles) {
      setCycle(0);
    }
    setIsPlaying(prev => !prev);
  }, [cycle, totalCycles]);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCycle(prev => {
          if (prev < totalCycles) return prev + 1;
          clearInterval(timerRef.current!);
          setIsPlaying(false);
          return prev;
        });
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  return { cycle, isPlaying, step, reset, togglePlay };
}

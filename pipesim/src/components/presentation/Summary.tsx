import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RotateCcw } from "lucide-react";
import { motion } from "framer-motion";

export function Summary({ onReset }: { onReset: () => void }) {
  const points = [
    {
      title: "ADDRESSING",
      desc: "How operands are specified and effective addresses calculated."
    },
    {
      title: "REGISTERS",
      desc: "Where processor state and temporary data is held."
    },
    {
      title: "PIPELINING",
      desc: "How instruction work overlaps to increase throughput."
    },
    {
      title: "HAZARDS",
      desc: "Why the pipeline must stall to preserve correctness."
    }
  ];

  return (
    <div className="w-full flex flex-col items-center justify-center min-h-[60vh] py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-5xl mb-16">
        {points.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="h-full bg-slate-50 dark:bg-slate-900 border-none shadow-sm">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="text-sm font-bold tracking-widest text-primary mb-3">{p.title}</div>
                <div className="text-sm text-muted-foreground">{p.desc}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="text-2xl md:text-4xl font-mono font-bold tracking-widest text-slate-300 dark:text-slate-700 mb-12 flex items-center justify-center flex-wrap gap-4"
      >
        <span>IF</span> <span className="text-primary/50">→</span>
        <span>ID</span> <span className="text-primary/50">→</span>
        <span>OF</span> <span className="text-primary/50">→</span>
        <span>IE</span> <span className="text-primary/50">→</span>
        <span>W</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <Button size="lg" onClick={onReset} className="font-bold tracking-wide">
          <RotateCcw className="mr-2 h-5 w-5" /> Run Again
        </Button>
      </motion.div>
    </div>
  );
}

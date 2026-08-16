import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export function PerformanceComparison() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card>
        <CardContent className="p-6">
          <div className="text-sm font-bold text-muted-foreground mb-4 tracking-wider uppercase">Sequential</div>
          <div className="font-mono space-y-1 mb-4 text-slate-600 dark:text-slate-400">
            <div>4 × 90 minutes</div>
            <div>= 360 minutes</div>
          </div>
          <div className="text-4xl font-bold text-slate-800 dark:text-slate-200">
            6 hours
          </div>
        </CardContent>
      </Card>
      
      <Card className="border-primary/50 bg-primary/5 dark:bg-primary/10">
        <CardContent className="p-6">
          <div className="text-sm font-bold text-primary mb-4 tracking-wider uppercase">Pipelined</div>
          <div className="font-mono space-y-1 mb-4 text-primary/70">
            <div>Initial load: 90m</div>
            <div>3 subsequent: 3 × 30m = 90m</div>
          </div>
          <div className="text-4xl font-bold text-primary">
            2.5 hours
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function MMUDiagram() {
  return (
    <Card className="w-full mt-8">
      <CardHeader>
        <CardTitle className="text-lg">Memory Management Unit (MMU)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-8 bg-slate-50 dark:bg-slate-900 rounded-lg border font-mono text-sm">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-center w-full md:w-1/4 bg-white dark:bg-slate-800 p-4 rounded shadow-sm border"
          >
            <div className="text-xs text-muted-foreground mb-2">CPU Sees</div>
            <div className="font-bold text-primary">Virtual Address</div>
            <div className="text-xs text-slate-500 mt-1">e.g., 0x0040</div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="hidden md:flex flex-col items-center justify-center px-4"
          >
            <div className="h-px w-16 bg-slate-300 relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2 h-2 border-t-2 border-r-2 border-slate-300 rotate-45" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center w-full md:w-1/3 bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-xl shadow-md border-2 border-indigo-200 dark:border-indigo-800"
          >
            <div className="font-bold text-indigo-700 dark:text-indigo-300">MMU</div>
            <div className="text-xs text-indigo-600/70 dark:text-indigo-400/70 mt-1">
              Invisible to programmer.<br/>Translates addresses.
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="hidden md:flex flex-col items-center justify-center px-4"
          >
            <div className="h-px w-16 bg-slate-300 relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2 h-2 border-t-2 border-r-2 border-slate-300 rotate-45" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-center w-full md:w-1/4 bg-white dark:bg-slate-800 p-4 rounded shadow-sm border"
          >
            <div className="text-xs text-muted-foreground mb-2">Memory Sees</div>
            <div className="font-bold text-emerald-600 dark:text-emerald-400">Physical Address</div>
            <div className="text-xs text-slate-500 mt-1">e.g., 0xA040</div>
          </motion.div>

        </div>
      </CardContent>
    </Card>
  );
}

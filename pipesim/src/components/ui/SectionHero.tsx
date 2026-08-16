import React from "react";
import { motion } from "framer-motion";
import { TypewriterText } from "./TypewriterText";

interface SectionHeroProps {
  title: string;
  subtitle: string;
}

export function SectionHero({ title, subtitle }: SectionHeroProps) {
  return (
    <div className="mb-12 text-center relative z-10">
      <motion.h2 
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/70"
      >
        {title}
      </motion.h2>
      <div className="text-lg text-muted-foreground max-w-2xl mx-auto h-14">
        <TypewriterText text={subtitle} delay={0.2} speed={25} />
      </div>
    </div>
  );
}

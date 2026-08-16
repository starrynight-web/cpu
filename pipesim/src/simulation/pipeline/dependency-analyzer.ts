import { Instruction } from "@/types/instruction";
import { Dependency } from "@/types/hazard";

export function analyzeDependencies(instructions: Instruction[]): Dependency[] {
  const dependencies: Dependency[] = [];

  for (let i = 0; i < instructions.length; i++) {
    const consumer = instructions[i];
    
    // Check backwards to find the most recent producer
    for (let j = i - 1; j >= 0; j--) {
      const producer = instructions[j];

      // RAW: Producer writes X, Consumer reads X
      for (const src of consumer.sources) {
        if (producer.destinations.includes(src)) {
          // Found a RAW dependency
          // Ensure we only record the most recent producer for a given register
          const existing = dependencies.find(d => d.consumerId === consumer.id && d.register === src && d.type === "Data");
          if (!existing) {
            dependencies.push({
              producerId: producer.id,
              consumerId: consumer.id,
              register: src,
              type: "Data"
            });
          }
        }
      }

      // WAR: Producer reads X, Consumer writes X
      for (const dest of consumer.destinations) {
        if (producer.sources.includes(dest)) {
          const existing = dependencies.find(d => d.consumerId === consumer.id && d.register === dest && d.type === "Anti");
          if (!existing) {
            dependencies.push({
              producerId: producer.id,
              consumerId: consumer.id,
              register: dest,
              type: "Anti"
            });
          }
        }
      }

      // WAW: Producer writes X, Consumer writes X
      for (const dest of consumer.destinations) {
        if (producer.destinations.includes(dest)) {
          const existing = dependencies.find(d => d.consumerId === consumer.id && d.register === dest && d.type === "Output");
          if (!existing) {
            dependencies.push({
              producerId: producer.id,
              consumerId: consumer.id,
              register: dest,
              type: "Output"
            });
          }
        }
      }
    }
  }

  return dependencies;
}

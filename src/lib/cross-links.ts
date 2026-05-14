import { PERSONAS } from "./personas";
import type { Persona } from "./types";

// For a technique id, return personas where it BACKFIRES vs LANDS.
// Drives the per-technique "Persona response" section.
export function personasFor(techniqueId: string): {
  contraindicated: Persona[];
  responsive: Persona[];
} {
  return {
    contraindicated: PERSONAS.filter((p) => p.contraindicatedTechniques.includes(techniqueId)),
    responsive: PERSONAS.filter((p) => p.likelyResponsiveTechniques.includes(techniqueId)),
  };
}

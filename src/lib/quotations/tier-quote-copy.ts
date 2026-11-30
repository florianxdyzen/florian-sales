/** Tier-specific structure & warranty copy shown on solar proposals. */

import {
  applyMicronToSpec,
  type StructureMicron,
} from "@/lib/quotations/structure-micron";

export type QuoteTierCopy = {
  structureMounting: string;
  structureRafter: string;
};

export const PREMIUM_TIER_COPY: QuoteTierCopy = {
  structureMounting: "80 Micron HDGI 80×40 mm",
  structureRafter: "60×40 mm",
};

export const REGULAR_TIER_COPY: QuoteTierCopy = {
  structureMounting: "80 Micron HDGI 60×40 mm",
  structureRafter: "40×40 mm",
};

export function quoteTierCopy(
  tier: "premium" | "regular" | null | undefined,
  micron?: StructureMicron | null
): QuoteTierCopy {
  const base = tier === "regular" ? REGULAR_TIER_COPY : PREMIUM_TIER_COPY;
  if (micron == null) return base;
  return {
    ...base,
    structureMounting: applyMicronToSpec(base.structureMounting, micron),
  };
}

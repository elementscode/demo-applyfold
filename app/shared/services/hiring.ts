export const COMPANY = "Wrenbolt";

export type Stage = "applied" | "screen" | "interview" | "offer" | "hired" | "rejected";

export type Recommendation = "strong_no" | "no" | "yes" | "strong_yes";

export type Criterion = "skills" | "communication" | "ownership";

import type { BadgeVariant } from "@elements/ui/badge";

export interface StageInfo {
  id: Stage;
  label: string;
  intent: BadgeVariant;
}

export const STAGES: StageInfo[] = [
  { id: "applied", label: "Applied", intent: "neutral" },
  { id: "screen", label: "Screen", intent: "info" },
  { id: "interview", label: "Interview", intent: "accent" },
  { id: "offer", label: "Offer", intent: "warning" },
  { id: "hired", label: "Hired", intent: "success" },
  { id: "rejected", label: "Rejected", intent: "danger" },
];

export const CRITERIA: { id: Criterion; label: string; hint: string }[] = [
  { id: "skills", label: "Skills", hint: "Depth in the craft the role needs" },
  { id: "communication", label: "Communication", hint: "Clear, structured, listens well" },
  { id: "ownership", label: "Ownership", hint: "Drives outcomes without being chased" },
];

export const RECOMMENDATIONS: { id: Recommendation; label: string; intent: BadgeVariant }[] = [
  { id: "strong_no", label: "Strong no", intent: "danger" },
  { id: "no", label: "No", intent: "warning" },
  { id: "yes", label: "Yes", intent: "info" },
  { id: "strong_yes", label: "Strong yes", intent: "success" },
];

export function stageInfo(id: string): StageInfo {
  return STAGES.find((s) => s.id === id) ?? STAGES[0];
}

export function recommendationInfo(id: string) {
  return RECOMMENDATIONS.find((r) => r.id === id) ?? RECOMMENDATIONS[0];
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export function shortDate(d: Date): string {
  return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function daysAgo(d: Date): string {
  let days = Math.floor((Date.now() - +new Date(d)) / 86400000);

  if (days <= 0) {
    return "today";
  }

  if (days === 1) {
    return "yesterday";
  }

  return `${days}d ago`;
}

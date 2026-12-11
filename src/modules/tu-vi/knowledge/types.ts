import type { PalaceId } from "../domain/palaces";

export type ReviewStatus = "draft" | "pending_review" | "verified" | "deprecated";

export interface KnowledgeEntry {
  id: string;
  title: string;
  category: "main-star" | "main-star-in-palace" | "combination" | "minor-star" | "transform" | "palace" | "relation" | "void";
  school: string;
  version: string;
  conditions: string;
  interpretation: string;
  relatedStars: string[];
  relatedPalaces: PalaceId[];
  sources: string[];
  reviewStatus: ReviewStatus;
  updatedAt: string;
}

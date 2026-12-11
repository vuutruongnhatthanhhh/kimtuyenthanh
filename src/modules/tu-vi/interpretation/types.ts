import type { PalaceId } from "../domain/palaces";
import type { KnowledgePolicy } from "../knowledge/catalog";
import type { Tone } from "../knowledge/others";
import type { ReviewStatus } from "../knowledge/types";

export interface Finding {
  id: string;
  title: string;
  text: string;
  tone: Tone;
  palace?: PalaceId;
  /** Cơ sở luận giải: mọi nhận định đều truy được về cung, sao, quy tắc và mục kiến thức. */
  basis: { palaces: PalaceId[]; stars: string[]; rules: string[]; entries: string[]; sources: string[] };
  reviewStatus: ReviewStatus;
}

export interface ReportSection {
  id: string;
  title: string;
  lead: string;
  findings: Finding[];
  /** Số nhận định bị ẩn do chưa thẩm định (chính sách strict). */
  hidden: number;
  reflections: string[];
  advice?: string;
  note?: string;
}

export interface Report {
  reportVersion: string;
  knowledgeVersion: string;
  engineVersion: string;
  policy: KnowledgePolicy;
  sections: ReportSection[];
}

/**
 * Điểm mở rộng cho AI/RAG sau này. Bộ diễn đạt chỉ nhận báo cáo đã tính xong và chỉ được
 * viết lại câu chữ; không được thêm sao, đổi cung hay tự thêm nguồn.
 */
export interface ReportNarrator {
  narrate(report: Report): Promise<Report>;
}

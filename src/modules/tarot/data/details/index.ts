import { COC_DETAILS } from "./coc";
import { GAY_DETAILS } from "./gay";
import { KIEM_DETAILS } from "./kiem";
import { MAJOR_DETAILS } from "./major";
import { TIEN_DETAILS } from "./tien";
import type { CardDetail } from "./types";

export type { CardDetail } from "./types";

/** Nội dung chi tiết theo đúng thứ tự 78 lá của DECK: 22 Ẩn chính, rồi Gậy, Cốc, Kiếm, Tiền. */
export const DETAILS: CardDetail[] = [...MAJOR_DETAILS, ...GAY_DETAILS, ...COC_DETAILS, ...KIEM_DETAILS, ...TIEN_DETAILS];

/** Nội dung chi tiết của lá thứ `id` trong DECK. */
export const detailOf = (id: number): CardDetail => DETAILS[id];

export const PALACE_IDS = [
  "menh", "phu-mau", "phuc-duc", "dien-trach", "quan-loc", "no-boc",
  "thien-di", "tat-ach", "tai-bach", "tu-tuc", "phu-the", "huynh-de",
] as const;
export type PalaceId = (typeof PALACE_IDS)[number];

export const PALACE_NAMES: Record<PalaceId, string> = {
  menh: "Mệnh", "phu-mau": "Phụ Mẫu", "phuc-duc": "Phúc Đức", "dien-trach": "Điền Trạch", "quan-loc": "Quan Lộc", "no-boc": "Nô Bộc",
  "thien-di": "Thiên Di", "tat-ach": "Tật Ách", "tai-bach": "Tài Bạch", "tu-tuc": "Tử Tức", "phu-the": "Phu Thê", "huynh-de": "Huynh Đệ",
};

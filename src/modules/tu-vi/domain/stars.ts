import type { Element } from "@/modules/lich/can-chi";

export type StarGroup = "chinh-tinh" | "cat-tinh" | "sat-tinh" | "tu-hoa" | "tap-tinh" | "thai-tue" | "bac-si" | "trang-sinh";
export type StarId = string;

export const MAIN_STARS = [
  "tu-vi", "thien-co", "thai-duong", "vu-khuc", "thien-dong", "liem-trinh",
  "thien-phu", "thai-am", "tham-lang", "cu-mon", "thien-tuong", "thien-luong", "that-sat", "pha-quan",
] as const;
export type MainStarId = (typeof MAIN_STARS)[number];

const group = (g: StarGroup, names: Record<string, string>) =>
  Object.fromEntries(Object.entries(names).map(([id, name]) => [id, { name, group: g }]));

export const STARS: Record<StarId, { name: string; group: StarGroup }> = {
  ...group("chinh-tinh", {
    "tu-vi": "Tử Vi", "thien-co": "Thiên Cơ", "thai-duong": "Thái Dương", "vu-khuc": "Vũ Khúc", "thien-dong": "Thiên Đồng", "liem-trinh": "Liêm Trinh",
    "thien-phu": "Thiên Phủ", "thai-am": "Thái Âm", "tham-lang": "Tham Lang", "cu-mon": "Cự Môn", "thien-tuong": "Thiên Tướng",
    "thien-luong": "Thiên Lương", "that-sat": "Thất Sát", "pha-quan": "Phá Quân",
  }),
  ...group("cat-tinh", {
    "ta-phu": "Tả Phù", "huu-bat": "Hữu Bật", "van-xuong": "Văn Xương", "van-khuc": "Văn Khúc", "thien-khoi": "Thiên Khôi",
    "thien-viet": "Thiên Việt", "loc-ton": "Lộc Tồn", "thien-ma": "Thiên Mã",
  }),
  ...group("sat-tinh", {
    "kinh-duong": "Kình Dương", "da-la": "Đà La", "hoa-tinh": "Hỏa Tinh", "linh-tinh": "Linh Tinh", "dia-khong": "Địa Không", "dia-kiep": "Địa Kiếp",
  }),
  ...group("tu-hoa", { "hoa-loc": "Hóa Lộc", "hoa-quyen": "Hóa Quyền", "hoa-khoa": "Hóa Khoa", "hoa-ky": "Hóa Kỵ" }),
  ...group("tap-tinh", {
    "dao-hoa": "Đào Hoa", "hong-loan": "Hồng Loan", "thien-hy": "Thiên Hỷ", "thien-hinh": "Thiên Hình", "thien-rieu": "Thiên Riêu",
    "thien-khong": "Thiên Không", "co-than": "Cô Thần", "qua-tu": "Quả Tú", "long-tri": "Long Trì", "phuong-cac": "Phượng Các",
    "thien-khoc": "Thiên Khốc", "thien-hu": "Thiên Hư", "hoa-cai": "Hoa Cái", "thien-duc": "Thiên Đức", "nguyet-duc": "Nguyệt Đức",
    "tam-thai": "Tam Thai", "bat-toa": "Bát Tọa", "thai-phu": "Thai Phụ", "phong-cao": "Phong Cáo", "quoc-an": "Quốc Ấn",
    "duong-phu": "Đường Phù", "thien-tai": "Thiên Tài", "thien-tho": "Thiên Thọ",
  }),
  ...group("thai-tue", {
    "thai-tue": "Thái Tuế", "thieu-duong": "Thiếu Dương", "tang-mon": "Tang Môn", "thieu-am": "Thiếu Âm", "quan-phu": "Quan Phù",
    "tu-phu": "Tử Phù", "tue-pha": "Tuế Phá", "long-duc": "Long Đức", "bach-ho": "Bạch Hổ", "phuc-duc-tinh": "Phúc Đức",
    "dieu-khach": "Điếu Khách", "truc-phu": "Trực Phù",
  }),
  ...group("bac-si", {
    "bac-si": "Bác Sĩ", "luc-si": "Lực Sĩ", "thanh-long": "Thanh Long", "tieu-hao": "Tiểu Hao", "tuong-quan": "Tướng Quân", "tau-thu": "Tấu Thư",
    "phi-liem": "Phi Liêm", "hy-than": "Hỷ Thần", "benh-phu": "Bệnh Phù", "dai-hao": "Đại Hao", "phuc-binh": "Phục Binh", "quan-phu-bs": "Quan Phủ",
  }),
  ...group("trang-sinh", {
    "ts-trang-sinh": "Tràng Sinh", "ts-moc-duc": "Mộc Dục", "ts-quan-doi": "Quan Đới", "ts-lam-quan": "Lâm Quan", "ts-de-vuong": "Đế Vượng",
    "ts-suy": "Suy", "ts-benh": "Bệnh", "ts-tu": "Tử", "ts-mo": "Mộ", "ts-tuyet": "Tuyệt", "ts-thai": "Thai", "ts-duong": "Dưỡng",
  }),
};

/** Ngũ hành của 14 chính tinh theo cách gán phổ biến ở Việt Nam. */
export const MAIN_STAR_ELEMENTS: Record<MainStarId, Element> = {
  "tu-vi": "tho", "thien-co": "moc", "thai-duong": "hoa", "vu-khuc": "kim", "thien-dong": "thuy", "liem-trinh": "hoa", "thien-phu": "tho",
  "thai-am": "thuy", "tham-lang": "thuy", "cu-mon": "thuy", "thien-tuong": "thuy", "thien-luong": "moc", "that-sat": "kim", "pha-quan": "thuy",
};

export const starName = (id: StarId) => STARS[id]?.name ?? id;

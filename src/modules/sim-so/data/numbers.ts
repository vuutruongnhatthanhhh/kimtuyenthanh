import type { Element } from "@/modules/lich/can-chi";

/**
 * Ý nghĩa con số theo cách đọc Hán Việt và cách hiểu dân gian.
 * Hành theo Hà Đồ: 1, 6 Thủy; 2, 7 Hỏa; 3, 8 Mộc; 4, 9 Kim; 5, 0 (10) Thổ. Số lẻ dương, số chẵn âm.
 */
export interface DigitInfo {
  d: number;
  han: string;
  word: string;
  folk: string;
  element: Element;
}

export const DIGITS: DigitInfo[] = [
  { d: 0, han: "Linh", word: "Tròn đầy", folk: "Số tròn, vừa là khởi đầu vừa là trọn vẹn. Có người hiểu là “không”, người khác hiểu là viên mãn; trong tổng nút, 0 được tính là 10 nút.", element: "tho" },
  { d: 1, han: "Nhất", word: "Sinh, độc nhất", folk: "Số đứng đầu, gợi sự khởi đầu, độc lập và vị trí thứ nhất. Dân gian hay đọc là “sinh”.", element: "thuy" },
  { d: 2, han: "Nhị", word: "Mãi", folk: "Số cặp đôi, cân bằng. Trong nhiều cặp số, 2 được đọc là “mãi”, như 26 mãi lộc, 28 mãi phát.", element: "hoa" },
  { d: 3, han: "Tam", word: "Tài", folk: "Đọc gần với “tài”. Ba cũng là số của tam tài: Thiên, Địa, Nhân.", element: "moc" },
  { d: 4, han: "Tứ", word: "Tứ quý", folk: "Một số người kiêng vì gần âm với một chữ không may trong tiếng Hán. Người khác lại hiểu là tứ quý, bốn mùa, bốn phương vững chãi. Đây chỉ là cách đọc theo âm.", element: "kim" },
  { d: 5, han: "Ngũ", word: "Phúc, sinh", folk: "Số giữa của dãy 1–9, gợi sự cân bằng; ngũ phúc, ngũ hành. Hay được đọc là “sinh” trong 56 sinh lộc, 58 sinh phát.", element: "tho" },
  { d: 6, han: "Lục", word: "Lộc", folk: "Đọc gần với “lộc”, được ưa chuộng nhất cùng với số 8. Sáu cũng gợi sự suôn sẻ (lục lục đại thuận).", element: "thuy" },
  { d: 7, han: "Thất", word: "Thần tài", folk: "Một số người ngại vì “thất” gần với mất mát; nhưng 7 lại đứng trong 79, 78 là các cặp được ưa chuộng. Cùng một số, mỗi người hiểu một khác.", element: "hoa" },
  { d: 8, han: "Bát", word: "Phát", folk: "Đọc gần với “phát”, gợi sự phát triển. Đây là số được ưa thích nhất ở Việt Nam và nhiều nước Á Đông.", element: "moc" },
  { d: 9, han: "Cửu", word: "Trường cửu", folk: "Số lớn nhất trong các số đơn, gợi sự bền lâu và quyền uy; xưa gắn với vua (cửu ngũ chí tôn).", element: "kim" },
];

/** Cặp và cụm số quen thuộc. `code` được tìm trong 6 số cuối. */
export interface NumberCombo { code: string; name: string; about: string }

export const COMBOS: NumberCombo[] = [
  { code: "1102", name: "Độc nhất vô nhị", about: "Đọc theo âm: một, một, không, hai. Gợi sự riêng có." },
  { code: "4078", name: "Bốn mùa không thất bát", about: "Đọc theo âm: bốn, không, bảy, tám. Gợi sự đủ đầy quanh năm." },
  { code: "1368", name: "Nhất tài lộc phát", about: "Bốn số mang bốn chữ đẹp liền nhau." },
  { code: "6789", name: "Sang bằng tất cả", about: "Bốn số tiến liên tiếp, đọc vui là “sáu bảy tám chín”." },
  { code: "8683", name: "Phát lộc phát tài", about: "Ghép hai cặp 86 và 83." },
  { code: "3979", name: "Thần tài nhỏ, thần tài lớn", about: "Ghép 39 và 79." },
  { code: "68", name: "Lộc phát", about: "Cặp số được ưa chuộng nhất." },
  { code: "86", name: "Phát lộc", about: "Đảo của 68, cùng ý nghĩa." },
  { code: "88", name: "Phát phát", about: "Hai lần phát." },
  { code: "66", name: "Lộc lộc", about: "Hai lần lộc." },
  { code: "99", name: "Trường cửu", about: "Gợi sự bền lâu." },
  { code: "39", name: "Thần tài nhỏ", about: "Theo cách gọi trong buôn bán của người Hoa ở Chợ Lớn." },
  { code: "79", name: "Thần tài lớn", about: "Theo cách gọi trong buôn bán của người Hoa ở Chợ Lớn." },
  { code: "38", name: "Ông địa nhỏ", about: "Ông Địa đi cùng Thần Tài trên bàn thờ của người buôn bán." },
  { code: "78", name: "Ông địa lớn", about: "Ông Địa đi cùng Thần Tài trên bàn thờ của người buôn bán." },
  { code: "36", name: "Tài lộc", about: "Tam là tài, lục là lộc." },
  { code: "83", name: "Phát tài", about: "Bát là phát, tam là tài." },
  { code: "26", name: "Mãi lộc", about: "Nhị là mãi, lục là lộc." },
  { code: "28", name: "Mãi phát", about: "Nhị là mãi, bát là phát." },
  { code: "56", name: "Sinh lộc", about: "Ngũ đọc là sinh, lục là lộc." },
  { code: "58", name: "Sinh phát", about: "Ngũ đọc là sinh, bát là phát." },
  { code: "16", name: "Nhất lộc", about: "Một là nhất, lục là lộc." },
  { code: "18", name: "Nhất phát", about: "Một là nhất, bát là phát." },
];

/** Tên các dạng đuôi số, dùng ở trang ý nghĩa và trong kết quả. */
export const PATTERN_INFO: { id: string; name: string; example: string; about: string }[] = [
  { id: "luc-quy", name: "Lục quý", example: "…888888", about: "Sáu số cuối giống nhau. Rất hiếm." },
  { id: "ngu-quy", name: "Ngũ quý", example: "…99999", about: "Năm số cuối giống nhau." },
  { id: "tu-quy", name: "Tứ quý", example: "…6666", about: "Bốn số cuối giống nhau, dễ nhớ và được ưa chuộng." },
  { id: "tam-hoa", name: "Tam hoa", example: "…777", about: "Ba số cuối giống nhau." },
  { id: "tien", name: "Số tiến", example: "…1234, …6789", about: "Các số cuối tăng dần đều, gợi sự đi lên." },
  { id: "taxi", name: "Số taxi", example: "…686686, …393939", about: "Một cụm ba số (hoặc hai số) lặp lại. Tên gọi từ các số tổng đài taxi dễ nhớ." },
  { id: "lap", name: "Số lặp", example: "…6868", about: "Một cặp số lặp lại hai lần." },
  { id: "kep", name: "Số kép", example: "…6688", about: "Hai cặp số đôi liền nhau." },
  { id: "ganh", name: "Số gánh (soi gương)", example: "…6886, …12321", about: "Đọc xuôi ngược như nhau." },
  { id: "nam-sinh", name: "Đuôi năm sinh", example: "…1990", about: "Bốn số cuối là một năm, thường là năm sinh của chủ thuê bao hoặc người thân." },
  { id: "ngay-sinh", name: "Đuôi ngày sinh", example: "…200590", about: "Sáu số cuối là một ngày theo dạng ngày tháng năm (2 số)." },
];

/** Nhà mạng theo đầu số gốc (3 số đầu). Thuê bao có thể đã chuyển mạng giữ số. */
export const CARRIERS: { name: string; prefixes: string[] }[] = [
  { name: "Viettel", prefixes: ["086", "096", "097", "098", "032", "033", "034", "035", "036", "037", "038", "039"] },
  { name: "Vinaphone", prefixes: ["088", "091", "094", "081", "082", "083", "084", "085"] },
  { name: "MobiFone", prefixes: ["089", "090", "093", "070", "076", "077", "078", "079"] },
  { name: "Vietnamobile", prefixes: ["092", "052", "056", "058"] },
  { name: "Gmobile", prefixes: ["099", "059"] },
  { name: "Itelecom", prefixes: ["087"] },
  { name: "Reddi", prefixes: ["055"] },
];

/** Đổi thuê bao 11 số sang 10 số năm 2018. */
export const PREFIX_CHANGES: [string, string, string][] = [
  ["Viettel", "0162 → 032, 0163 → 033, 0164 → 034, 0165 → 035", "0166 → 036, 0167 → 037, 0168 → 038, 0169 → 039"],
  ["Vinaphone", "0123 → 083, 0124 → 084, 0125 → 085", "0127 → 081, 0129 → 082"],
  ["MobiFone", "0120 → 070, 0121 → 079, 0122 → 077", "0126 → 076, 0128 → 078"],
  ["Vietnamobile", "0186 → 056", "0188 → 058"],
  ["Gmobile", "0199 → 059", ""],
];

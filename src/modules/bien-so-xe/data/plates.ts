import type { Element } from "@/modules/lich/can-chi";

/**
 * Mã tỉnh trên biển số theo 63 tỉnh, thành trước đợt sắp xếp đơn vị hành chính năm 2025.
 * Sau sắp xếp, biển đã cấp vẫn giữ nguyên; cách cấp mới theo hướng dẫn của Bộ Công an.
 */
export const PROVINCES: [string, string][] = [
  ["11", "Cao Bằng"], ["12", "Lạng Sơn"], ["14", "Quảng Ninh"], ["15", "Hải Phòng"], ["16", "Hải Phòng"], ["17", "Thái Bình"],
  ["18", "Nam Định"], ["19", "Phú Thọ"], ["20", "Thái Nguyên"], ["21", "Yên Bái"], ["22", "Tuyên Quang"], ["23", "Hà Giang"],
  ["24", "Lào Cai"], ["25", "Lai Châu"], ["26", "Sơn La"], ["27", "Điện Biên"], ["28", "Hòa Bình"], ["29", "Hà Nội"],
  ["30", "Hà Nội"], ["31", "Hà Nội"], ["32", "Hà Nội"], ["33", "Hà Nội"], ["34", "Hải Dương"], ["35", "Ninh Bình"],
  ["36", "Thanh Hóa"], ["37", "Nghệ An"], ["38", "Hà Tĩnh"], ["40", "Hà Nội"], ["41", "TP. Hồ Chí Minh"], ["43", "Đà Nẵng"],
  ["47", "Đắk Lắk"], ["48", "Đắk Nông"], ["49", "Lâm Đồng"], ["50", "TP. Hồ Chí Minh"], ["51", "TP. Hồ Chí Minh"], ["52", "TP. Hồ Chí Minh"],
  ["53", "TP. Hồ Chí Minh"], ["54", "TP. Hồ Chí Minh"], ["55", "TP. Hồ Chí Minh"], ["56", "TP. Hồ Chí Minh"], ["57", "TP. Hồ Chí Minh"], ["58", "TP. Hồ Chí Minh"],
  ["59", "TP. Hồ Chí Minh"], ["60", "Đồng Nai"], ["61", "Bình Dương"], ["62", "Long An"], ["63", "Tiền Giang"], ["64", "Vĩnh Long"],
  ["65", "Cần Thơ"], ["66", "Đồng Tháp"], ["67", "An Giang"], ["68", "Kiên Giang"], ["69", "Cà Mau"], ["70", "Tây Ninh"],
  ["71", "Bến Tre"], ["72", "Bà Rịa – Vũng Tàu"], ["73", "Quảng Bình"], ["74", "Quảng Trị"], ["75", "Thừa Thiên Huế"], ["76", "Quảng Ngãi"],
  ["77", "Bình Định"], ["78", "Phú Yên"], ["79", "Khánh Hòa"], ["81", "Gia Lai"], ["82", "Kon Tum"], ["83", "Sóc Trăng"],
  ["84", "Trà Vinh"], ["85", "Ninh Thuận"], ["86", "Bình Thuận"], ["88", "Vĩnh Phúc"], ["89", "Hưng Yên"], ["90", "Hà Nam"],
  ["92", "Quảng Nam"], ["93", "Bình Phước"], ["94", "Bạc Liêu"], ["95", "Hậu Giang"], ["97", "Bắc Kạn"], ["98", "Bắc Giang"],
  ["99", "Bắc Ninh"],
];
export const provinceOf = (code: string) => PROVINCES.find(([c]) => c === code)?.[1] ?? null;

/** Gom mã theo tỉnh để hiển thị. */
export const PROVINCE_GROUPS: { name: string; codes: string[] }[] = PROVINCES.reduce<{ name: string; codes: string[] }[]>((acc, [code, name]) => {
  const g = acc.find((x) => x.name === name);
  if (g) g.codes.push(code);
  else acc.push({ name, codes: [code] });
  return acc;
}, []);

/** Màu biển số theo quy định hiện hành. */
export const PLATE_COLORS: { bg: string; fg: string; name: string; use: string }[] = [
  { bg: "#f4f1e8", fg: "#1a1a1a", name: "Nền trắng, chữ đen", use: "Xe của cá nhân, doanh nghiệp không kinh doanh vận tải." },
  { bg: "#e8c547", fg: "#1a1a1a", name: "Nền vàng, chữ đen", use: "Xe kinh doanh vận tải (taxi, xe khách, xe tải kinh doanh), áp dụng từ năm 2020." },
  { bg: "#1f4e9c", fg: "#ffffff", name: "Nền xanh, chữ trắng", use: "Xe của cơ quan nhà nước, đơn vị sự nghiệp công lập." },
  { bg: "#b3261e", fg: "#ffffff", name: "Nền đỏ, chữ trắng", use: "Xe quân sự." },
  { bg: "#f4f1e8", fg: "#b3261e", name: "Nền trắng, chữ đỏ", use: "Xe của cơ quan, tổ chức nước ngoài, có ký hiệu như NG (ngoại giao), NN, QT." },
];

/** Màu xe theo hành. */
export const CAR_COLORS: Record<Element, { names: string; swatches: string[] }> = {
  kim: { names: "Trắng, bạc, ghi xám", swatches: ["#f2f2f0", "#c0c3c7", "#8a8d91"] },
  moc: { names: "Xanh lá, xanh rêu", swatches: ["#3f7d4e", "#5e6b3a"] },
  thuy: { names: "Đen, xanh dương, xanh đen", swatches: ["#1b1b1d", "#24508f", "#1d2a3f"] },
  hoa: { names: "Đỏ, cam, hồng, tím", swatches: ["#b3261e", "#d9682b", "#c95b84", "#6d3f8f"] },
  tho: { names: "Vàng, nâu, be, cát", swatches: ["#d4a93a", "#7a5232", "#d8c7a4"] },
};

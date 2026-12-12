/** Toạ độ trung tâm một số thành phố (làm tròn 0,01°). Lệch vài chục km chỉ làm cung mọc lệch dưới nửa độ. */
export interface Place { id: string; name: string; lat: number; lon: number; tz: string }

export const VN_PLACES: Place[] = [
  ["ha-noi", "Hà Nội", 21.03, 105.85], ["tp-hcm", "TP Hồ Chí Minh", 10.78, 106.7], ["hai-phong", "Hải Phòng", 20.85, 106.69], ["da-nang", "Đà Nẵng", 16.05, 108.2],
  ["can-tho", "Cần Thơ", 10.05, 105.75], ["hue", "Huế", 16.46, 107.59], ["bac-ninh", "Bắc Ninh", 21.19, 106.08], ["hai-duong", "Hải Dương", 20.94, 106.33],
  ["ha-long", "Hạ Long (Quảng Ninh)", 20.95, 107.08], ["nam-dinh", "Nam Định", 20.43, 106.18], ["thai-nguyen", "Thái Nguyên", 21.59, 105.85], ["lao-cai", "Lào Cai", 22.49, 103.97],
  ["dien-bien", "Điện Biên Phủ", 21.39, 103.02], ["thanh-hoa", "Thanh Hóa", 19.81, 105.78], ["vinh", "Vinh (Nghệ An)", 18.68, 105.68], ["dong-hoi", "Đồng Hới (Quảng Bình)", 17.47, 106.62],
  ["quang-ngai", "Quảng Ngãi", 15.12, 108.79], ["quy-nhon", "Quy Nhơn (Bình Định)", 13.78, 109.22], ["pleiku", "Pleiku (Gia Lai)", 13.98, 108.0], ["buon-ma-thuot", "Buôn Ma Thuột (Đắk Lắk)", 12.67, 108.04],
  ["nha-trang", "Nha Trang (Khánh Hòa)", 12.24, 109.2], ["da-lat", "Đà Lạt (Lâm Đồng)", 11.94, 108.46], ["phan-thiet", "Phan Thiết (Bình Thuận)", 10.93, 108.1], ["bien-hoa", "Biên Hòa (Đồng Nai)", 10.96, 106.84],
  ["vung-tau", "Vũng Tàu", 10.35, 107.08], ["my-tho", "Mỹ Tho (Tiền Giang)", 10.36, 106.36], ["long-xuyen", "Long Xuyên (An Giang)", 10.39, 105.44], ["rach-gia", "Rạch Giá (Kiên Giang)", 10.01, 105.08],
  ["soc-trang", "Sóc Trăng", 9.6, 105.98], ["ca-mau", "Cà Mau", 9.18, 105.15],
].map(([id, name, lat, lon]) => ({ id: id as string, name: name as string, lat: lat as number, lon: lon as number, tz: "Asia/Ho_Chi_Minh" }));

export const WORLD_PLACES: Place[] = [
  { id: "bangkok", name: "Bangkok (Thái Lan)", lat: 13.76, lon: 100.5, tz: "Asia/Bangkok" },
  { id: "vientiane", name: "Viêng Chăn (Lào)", lat: 17.97, lon: 102.63, tz: "Asia/Vientiane" },
  { id: "phnom-penh", name: "Phnôm Pênh (Campuchia)", lat: 11.56, lon: 104.92, tz: "Asia/Phnom_Penh" },
  { id: "singapore", name: "Singapore", lat: 1.35, lon: 103.82, tz: "Asia/Singapore" },
  { id: "taipei", name: "Đài Bắc (Đài Loan)", lat: 25.03, lon: 121.57, tz: "Asia/Taipei" },
  { id: "seoul", name: "Seoul (Hàn Quốc)", lat: 37.57, lon: 126.98, tz: "Asia/Seoul" },
  { id: "tokyo", name: "Tokyo (Nhật Bản)", lat: 35.68, lon: 139.65, tz: "Asia/Tokyo" },
  { id: "beijing", name: "Bắc Kinh (Trung Quốc)", lat: 39.9, lon: 116.41, tz: "Asia/Shanghai" },
  { id: "sydney", name: "Sydney (Úc)", lat: -33.87, lon: 151.21, tz: "Australia/Sydney" },
  { id: "melbourne", name: "Melbourne (Úc)", lat: -37.81, lon: 144.96, tz: "Australia/Melbourne" },
  { id: "moscow", name: "Moskva (Nga)", lat: 55.76, lon: 37.62, tz: "Europe/Moscow" },
  { id: "berlin", name: "Berlin (Đức)", lat: 52.52, lon: 13.4, tz: "Europe/Berlin" },
  { id: "prague", name: "Praha (Séc)", lat: 50.08, lon: 14.44, tz: "Europe/Prague" },
  { id: "paris", name: "Paris (Pháp)", lat: 48.86, lon: 2.35, tz: "Europe/Paris" },
  { id: "london", name: "London (Anh)", lat: 51.51, lon: -0.13, tz: "Europe/London" },
  { id: "toronto", name: "Toronto (Canada)", lat: 43.65, lon: -79.38, tz: "America/Toronto" },
  { id: "new-york", name: "New York (Mỹ)", lat: 40.71, lon: -74.01, tz: "America/New_York" },
  { id: "houston", name: "Houston (Mỹ)", lat: 29.76, lon: -95.37, tz: "America/Chicago" },
  { id: "san-jose", name: "San Jose (Mỹ)", lat: 37.34, lon: -121.89, tz: "America/Los_Angeles" },
  { id: "los-angeles", name: "Los Angeles (Mỹ)", lat: 34.05, lon: -118.24, tz: "America/Los_Angeles" },
];

export const PLACES = [...VN_PLACES, ...WORLD_PLACES];
export const placeById = (id: string) => PLACES.find((p) => p.id === id);

import type { Element } from "@/modules/lich/can-chi";

/**
 * Từ điển chữ dùng đặt tên, theo nghĩa Hán Việt phổ biến.
 * `element` chỉ gán khi bộ thủ hoặc nghĩa của chữ chỉ rõ một hành (sông, biển là Thủy; cây, hoa là Mộc;
 * mặt trời, ánh sáng là Hỏa; núi, đá, đất là Thổ; vàng, bạc, mùa thu là Kim). Chữ không rõ hành để null.
 * Một âm tiếng Việt có thể ứng với nhiều chữ Hán: mỗi chữ là một dòng.
 */
export type Gender = "nam" | "nu" | "ca-hai";
export type Tag = "thong-minh" | "binh-an" | "manh-me" | "xinh-dep" | "nhan-hau" | "thanh-dat" | "thien-nhien" | "tuoi-sang" | "quy-gia";
export type Role = "ten" | "dem" | "ca-hai";

export interface NameWord {
  word: string;
  han: string;
  meaning: string;
  element: Element | null;
  gender: Gender;
  tags: Tag[];
  role: Role;
}

export const TAGS: { id: Tag; name: string }[] = [
  { id: "thong-minh", name: "Thông minh, học giỏi" },
  { id: "binh-an", name: "Bình an, may mắn" },
  { id: "manh-me", name: "Mạnh mẽ, kiên định" },
  { id: "xinh-dep", name: "Xinh đẹp, thanh tao" },
  { id: "nhan-hau", name: "Nhân hậu, hiếu thảo" },
  { id: "thanh-dat", name: "Thành đạt, thịnh vượng" },
  { id: "thien-nhien", name: "Gần thiên nhiên" },
  { id: "tuoi-sang", name: "Tươi sáng, vui vẻ" },
  { id: "quy-gia", name: "Quý giá, được nâng niu" },
];

type Row = [string, string, string, Element | null, Gender, Tag[], Role?];

const ROWS: Row[] = [
  // ---- Dùng cho cả nam và nữ
  ["An", "安", "Bình an, yên ổn", null, "ca-hai", ["binh-an"]],
  ["Anh", "英", "Tinh anh, tài giỏi; cũng có nghĩa là hoa", null, "ca-hai", ["thong-minh"]],
  ["Bảo", "寶", "Báu vật, điều quý giá", null, "ca-hai", ["quy-gia"]],
  ["Dương", "陽", "Mặt trời, ánh nắng", "hoa", "ca-hai", ["tuoi-sang"]],
  ["Dương", "洋", "Biển lớn, đại dương", "thuy", "ca-hai", ["thien-nhien"]],
  ["Giang", "江", "Sông lớn", "thuy", "ca-hai", ["thien-nhien"]],
  ["Hiếu", "孝", "Hiếu thảo với cha mẹ", null, "ca-hai", ["nhan-hau"]],
  ["Hiểu", "曉", "Bình minh; hiểu biết", "hoa", "ca-hai", ["thong-minh", "tuoi-sang"]],
  ["Hòa", "和", "Hòa thuận, êm ấm", null, "ca-hai", ["binh-an"]],
  ["Khánh", "慶", "Mừng vui, điều lành", null, "ca-hai", ["binh-an"]],
  ["Kim", "金", "Vàng, kim loại quý", "kim", "ca-hai", ["quy-gia"]],
  ["Minh", "明", "Sáng sủa, thông minh", "hoa", "ca-hai", ["thong-minh", "tuoi-sang"]],
  ["Ngọc", "玉", "Viên ngọc quý", null, "ca-hai", ["quy-gia"]],
  ["Nguyên", "元", "Khởi đầu, nguyên vẹn", null, "ca-hai", []],
  ["Phúc", "福", "Phúc lành", null, "ca-hai", ["binh-an"]],
  ["Tâm", "心", "Tấm lòng", null, "ca-hai", ["nhan-hau"]],
  ["Thanh", "清", "Trong trẻo, thanh khiết", "thuy", "ca-hai", ["xinh-dep"]],
  ["Thanh", "青", "Màu xanh", "moc", "ca-hai", ["thien-nhien"]],
  ["Thiện", "善", "Tốt lành, lương thiện", null, "ca-hai", ["nhan-hau"]],
  ["Tường", "祥", "Điềm lành", null, "ca-hai", ["binh-an"]],
  ["Xuân", "春", "Mùa xuân", "moc", "ca-hai", ["tuoi-sang", "thien-nhien"]],
  ["Gia", "嘉", "Tốt đẹp, đáng khen", null, "ca-hai", [], "dem"],

  // ---- Thường dùng cho nam
  ["Bách", "柏", "Cây bách, xanh quanh năm", "moc", "nam", ["manh-me", "thien-nhien"]],
  ["Bình", "平", "Bằng phẳng, bình yên", null, "nam", ["binh-an"]],
  ["Cường", "強", "Mạnh mẽ", null, "nam", ["manh-me"]],
  ["Cương", "鋼", "Thép, cứng rắn", "kim", "nam", ["manh-me"]],
  ["Chí", "志", "Ý chí, chí hướng", null, "nam", ["manh-me"]],
  ["Công", "功", "Công lao, thành tựu", null, "nam", ["thanh-dat"]],
  ["Dũng", "勇", "Dũng cảm", null, "nam", ["manh-me"]],
  ["Duy", "維", "Gìn giữ, nối tiếp", null, "nam", []],
  ["Đạt", "達", "Thông suốt, thành đạt", null, "nam", ["thanh-dat"]],
  ["Đăng", "登", "Bước lên, đỗ đạt", null, "nam", ["thanh-dat"]],
  ["Đăng", "燈", "Ngọn đèn", "hoa", "nam", ["tuoi-sang"]],
  ["Đông", "東", "Phương Đông", "moc", "nam", []],
  ["Đức", "德", "Đạo đức, phẩm hạnh", null, "nam", ["nhan-hau"]],
  ["Hải", "海", "Biển", "thuy", "nam", ["thien-nhien"]],
  ["Hạo", "浩", "Mênh mông, rộng lớn", "thuy", "nam", []],
  ["Hào", "豪", "Hào kiệt, phóng khoáng", null, "nam", ["manh-me"]],
  ["Hậu", "厚", "Dày dặn, nhân hậu", null, "nam", ["nhan-hau"]],
  ["Hiển", "顯", "Hiển đạt, sáng tỏ", "hoa", "nam", ["thanh-dat"]],
  ["Hoàng", "煌", "Huy hoàng, rực rỡ", "hoa", "nam", ["tuoi-sang"]],
  ["Huy", "輝", "Rực rỡ, chói sáng", "hoa", "nam", ["tuoi-sang"]],
  ["Hùng", "雄", "Hùng mạnh", null, "nam", ["manh-me"]],
  ["Hưng", "興", "Hưng thịnh", null, "nam", ["thanh-dat"]],
  ["Khải", "凱", "Khải hoàn, chiến thắng", null, "nam", ["thanh-dat"]],
  ["Khang", "康", "Khỏe mạnh, an khang", null, "nam", ["binh-an"]],
  ["Khoa", "科", "Khoa cử, học vấn", null, "nam", ["thong-minh"]],
  ["Khôi", "魁", "Đứng đầu; khôi ngô", null, "nam", ["thanh-dat"]],
  ["Kiên", "堅", "Bền chắc, kiên định", "tho", "nam", ["manh-me"]],
  ["Kiệt", "傑", "Tài giỏi xuất chúng", null, "nam", ["thong-minh"]],
  ["Lâm", "林", "Rừng cây", "moc", "nam", ["thien-nhien"]],
  ["Long", "龍", "Rồng", null, "nam", ["manh-me"]],
  ["Lộc", "祿", "Phúc lộc", null, "nam", ["thanh-dat"]],
  ["Nam", "南", "Phương Nam", "hoa", "nam", []],
  ["Nghĩa", "義", "Nghĩa khí, lẽ phải", null, "nam", ["nhan-hau"]],
  ["Nhân", "仁", "Lòng nhân ái", null, "nam", ["nhan-hau"]],
  ["Nhật", "日", "Mặt trời", "hoa", "nam", ["tuoi-sang"]],
  ["Phát", "發", "Phát triển, phát đạt", null, "nam", ["thanh-dat"]],
  ["Phong", "風", "Gió", null, "nam", ["thien-nhien"]],
  ["Phú", "富", "Giàu có", null, "nam", ["thanh-dat"]],
  ["Quang", "光", "Ánh sáng", "hoa", "nam", ["tuoi-sang"]],
  ["Quân", "君", "Người quân tử", null, "nam", ["nhan-hau"]],
  ["Quốc", "國", "Đất nước", null, "nam", []],
  ["Sơn", "山", "Núi", "tho", "nam", ["manh-me", "thien-nhien"]],
  ["Tài", "才", "Tài năng", null, "nam", ["thong-minh"]],
  ["Thạch", "石", "Đá", "tho", "nam", ["manh-me"]],
  ["Thái", "泰", "Thái bình, to lớn", null, "nam", ["binh-an"]],
  ["Thành", "成", "Thành công, trọn vẹn", null, "nam", ["thanh-dat"]],
  ["Thắng", "勝", "Chiến thắng", null, "nam", ["manh-me"]],
  ["Thiên", "天", "Trời", null, "nam", []],
  ["Thịnh", "盛", "Thịnh vượng", null, "nam", ["thanh-dat"]],
  ["Thông", "聰", "Thông minh, sáng dạ", null, "nam", ["thong-minh"]],
  ["Tín", "信", "Chữ tín, đáng tin", null, "nam", ["nhan-hau"]],
  ["Toàn", "全", "Trọn vẹn", null, "nam", []],
  ["Trạch", "澤", "Đầm nước; ân trạch", "thuy", "nam", []],
  ["Trí", "智", "Trí tuệ", null, "nam", ["thong-minh"]],
  ["Trung", "忠", "Trung thành", null, "nam", ["nhan-hau"]],
  ["Trường", "長", "Dài lâu", null, "nam", []],
  ["Tuấn", "俊", "Tuấn tú, tài giỏi", null, "nam", ["thong-minh"]],
  ["Tùng", "松", "Cây tùng, vững chãi", "moc", "nam", ["manh-me", "thien-nhien"]],
  ["Uy", "威", "Uy nghi", null, "nam", ["manh-me"]],
  ["Việt", "越", "Vượt lên; nước Việt", null, "nam", []],
  ["Vinh", "榮", "Vinh hiển", "moc", "nam", ["thanh-dat"]],
  ["Vũ", "宇", "Vũ trụ, bầu trời", null, "nam", []],
  ["Vũ", "雨", "Mưa", "thuy", "nam", ["thien-nhien"]],
  ["Văn", "文", "Văn chương, văn hóa", null, "nam", ["thong-minh"], "dem"],
  ["Hữu", "有", "Có, sở hữu", null, "nam", [], "dem"],
  ["Đình", "廷", "Triều đình; nơi trang trọng", null, "nam", [], "dem"],

  // ---- Thường dùng cho nữ
  ["Ánh", "映", "Ánh sáng chiếu rọi", "hoa", "nu", ["tuoi-sang"]],
  ["Băng", "冰", "Băng giá, trong sạch", "thuy", "nu", []],
  ["Châu", "珠", "Ngọc trai", null, "nu", ["quy-gia", "xinh-dep"]],
  ["Chi", "芝", "Cỏ chi, loài cỏ quý", "moc", "nu", ["thien-nhien"]],
  ["Cúc", "菊", "Hoa cúc", "moc", "nu", ["thien-nhien"]],
  ["Diệp", "葉", "Lá cây", "moc", "nu", ["thien-nhien"]],
  ["Diễm", "艷", "Đẹp lộng lẫy", null, "nu", ["xinh-dep"]],
  ["Dung", "蓉", "Hoa phù dung", "moc", "nu", ["xinh-dep"]],
  ["Đan", "丹", "Màu đỏ son", "hoa", "nu", []],
  ["Đào", "桃", "Hoa đào", "moc", "nu", ["xinh-dep", "thien-nhien"]],
  ["Hà", "河", "Dòng sông", "thuy", "nu", ["thien-nhien"]],
  ["Hạ", "夏", "Mùa hạ", "hoa", "nu", ["tuoi-sang"]],
  ["Hạnh", "幸", "Hạnh phúc, may mắn", null, "nu", ["binh-an"]],
  ["Hằng", "姮", "Hằng Nga, chị Hằng", null, "nu", ["xinh-dep"]],
  ["Hân", "欣", "Vui vẻ, hân hoan", null, "nu", ["tuoi-sang"]],
  ["Hiền", "賢", "Hiền lành; hiền tài", null, "nu", ["nhan-hau"]],
  ["Hoa", "花", "Bông hoa", "moc", "nu", ["xinh-dep"]],
  ["Hồng", "紅", "Màu hồng, đỏ", "hoa", "nu", []],
  ["Hương", "香", "Hương thơm", null, "nu", ["xinh-dep"]],
  ["Huyền", "玄", "Huyền diệu; màu đen", "thuy", "nu", []],
  ["Khuê", "奎", "Sao Khuê, chủ về văn chương", null, "nu", ["thong-minh"]],
  ["Kiều", "嬌", "Xinh đẹp, mềm mại", null, "nu", ["xinh-dep"]],
  ["Lan", "蘭", "Hoa lan", "moc", "nu", ["xinh-dep"]],
  ["Liên", "蓮", "Hoa sen", "moc", "nu", ["xinh-dep", "thien-nhien"]],
  ["Linh", "靈", "Linh thiêng; lanh lợi", null, "nu", ["thong-minh"]],
  ["Ly", "璃", "Lưu ly, ngọc sáng", null, "nu", ["quy-gia"]],
  ["Mai", "梅", "Hoa mai", "moc", "nu", ["xinh-dep", "thien-nhien"]],
  ["Mỹ", "美", "Đẹp", null, "nu", ["xinh-dep"]],
  ["Nga", "娥", "Người con gái đẹp", null, "nu", ["xinh-dep"]],
  ["Ngân", "銀", "Bạc", "kim", "nu", ["quy-gia"]],
  ["Nguyệt", "月", "Mặt trăng", null, "nu", ["xinh-dep"]],
  ["Nhi", "兒", "Đứa trẻ, bé nhỏ", null, "nu", []],
  ["Như", "如", "Như ý", null, "nu", ["binh-an"]],
  ["Oanh", "鶯", "Chim oanh", null, "nu", []],
  ["Phương", "芳", "Hương thơm", "moc", "nu", ["xinh-dep"]],
  ["Quế", "桂", "Cây quế", "moc", "nu", ["thien-nhien"]],
  ["Quỳnh", "瓊", "Ngọc quỳnh; hoa quỳnh", null, "nu", ["xinh-dep", "quy-gia"]],
  ["Thảo", "草", "Cỏ; hiền thảo", "moc", "nu", ["nhan-hau", "thien-nhien"]],
  ["Thi", "詩", "Thơ ca", null, "nu", ["thong-minh"]],
  ["Thu", "秋", "Mùa thu", "kim", "nu", []],
  ["Thục", "淑", "Hiền thục", "thuy", "nu", ["nhan-hau"]],
  ["Thủy", "水", "Nước", "thuy", "nu", ["thien-nhien"]],
  ["Thư", "書", "Sách", null, "nu", ["thong-minh"]],
  ["Tiên", "仙", "Nàng tiên", null, "nu", ["xinh-dep"]],
  ["Trang", "莊", "Đoan trang", null, "nu", ["nhan-hau"]],
  ["Trâm", "簪", "Cây trâm cài tóc", null, "nu", ["xinh-dep"]],
  ["Trân", "珍", "Quý báu", null, "nu", ["quy-gia"]],
  ["Trúc", "竹", "Cây trúc", "moc", "nu", ["thien-nhien"]],
  ["Tuyết", "雪", "Tuyết trắng", "thuy", "nu", ["xinh-dep"]],
  ["Tuyền", "泉", "Dòng suối", "thuy", "nu", ["thien-nhien"]],
  ["Uyên", "淵", "Sâu sắc (như vực sâu)", "thuy", "nu", ["thong-minh"]],
  ["Vân", "雲", "Mây", "thuy", "nu", ["thien-nhien"]],
  ["Vy", "薇", "Hoa tường vi", "moc", "nu", ["xinh-dep"]],
  ["Yến", "燕", "Chim én", "hoa", "nu", []],
  ["Thị", "氏", "Chữ đệm truyền thống của phụ nữ", null, "nu", [], "dem"],
  ["Diệu", "妙", "Kỳ diệu, tinh tế", null, "nu", [], "dem"],
  ["Hoài", "懷", "Nhớ thương, ôm ấp", null, "nu", [], "dem"],
  ["Tuệ", "慧", "Trí tuệ", null, "nu", ["thong-minh"], "dem"],
  ["Cẩm", "錦", "Gấm vóc", null, "nu", ["quy-gia"], "dem"],
  ["Bích", "碧", "Ngọc bích; xanh biếc", null, "nu", ["quy-gia"], "dem"],
  ["Thùy", "垂", "Dịu dàng (rủ xuống)", null, "nu", ["xinh-dep"], "ca-hai"],
];

/** Chữ hay dùng làm chữ đệm (ngoài các chữ chỉ dùng làm đệm). Các chữ khác chỉ dùng làm tên. */
const MIDDLE = new Set(["An", "Anh", "Bảo", "Công", "Đức", "Gia", "Hoàng", "Hồng", "Khánh", "Kim", "Mai", "Minh", "Ngọc", "Nhật", "Phúc", "Phương", "Quang", "Quốc", "Thanh", "Thành", "Thiện", "Thu", "Trung", "Tuấn", "Xuân"]);

export const NAME_WORDS: NameWord[] = ROWS.map(([word, han, meaning, element, gender, tags, role]) => ({ word, han, meaning, element, gender, tags, role: role ?? (MIDDLE.has(word) ? "ca-hai" : "ten") }));

/** Họ phổ biến, theo các khảo sát thường được trích dẫn (Nguyễn chiếm khoảng 38%). */
export const COMMON_SURNAMES = ["Nguyễn", "Trần", "Lê", "Phạm", "Hoàng", "Huỳnh", "Phan", "Vũ", "Võ", "Đặng", "Bùi", "Đỗ", "Hồ", "Ngô", "Dương", "Lý"];

const key = (s: string) => s.normalize("NFC").toLowerCase();
export const wordsFor = (w: string) => NAME_WORDS.filter((x) => key(x.word) === key(w));

import type { Element } from "@/modules/lich/can-chi";

/**
 * Cây văn phòng. `elements` là hành gán theo màu chủ đạo, theo cách các danh sách phổ biến thường làm:
 * lá xanh là Mộc, hoa lá đỏ hồng là Hỏa, vàng nâu là Thổ, trắng bạc là Kim, cây trồng trong nước là Thủy.
 */
export interface Plant {
  id: string;
  name: string;
  latin: string;
  elements: Element[];
  why: string;
  light: "Chịu bóng" | "Sáng gián tiếp" | "Cần nắng";
  water: string;
  folk: string;
  caution: string | null;
}

export const PLANTS: Plant[] = [
  { id: "kim-tien", name: "Kim tiền", latin: "Zamioculcas zamiifolia", elements: ["moc"], why: "Lá xanh bóng", light: "Chịu bóng", water: "Khoảng 2 tuần một lần, để đất khô hẳn mới tưới.", folk: "Tên gọi gắn với tiền tài, rất phổ biến trên bàn làm việc.", caution: "Nhựa cây gây kích ứng nếu nhai; để xa trẻ nhỏ và thú cưng." },
  { id: "luoi-ho", name: "Lưỡi hổ", latin: "Dracaena trifasciata", elements: ["moc", "tho"], why: "Lá xanh, viền vàng", light: "Chịu bóng", water: "2–3 tuần một lần; tưới nhiều dễ thối gốc.", folk: "Dáng lá thẳng đứng, được xem là vững vàng, che chắn.", caution: "Độc nhẹ với chó mèo nếu ăn." },
  { id: "trau-ba", name: "Trầu bà", latin: "Epipremnum aureum", elements: ["moc", "thuy"], why: "Lá xanh, trồng được trong nước", light: "Sáng gián tiếp", water: "Khi mặt đất khô; trồng nước thì thay nước mỗi tuần.", folk: "Dây leo phát triển nhanh, tượng trưng cho sự đi lên.", caution: "Nhai lá gây kích ứng miệng." },
  { id: "phat-loc", name: "Phát lộc (trúc phát tài)", latin: "Dracaena sanderiana", elements: ["moc", "thuy"], why: "Thân xanh, thường trồng trong nước", light: "Sáng gián tiếp", water: "Giữ nước ngập rễ, thay nước mỗi tuần.", folk: "Hay được bó theo số cành mang ý nghĩa may mắn.", caution: "Độc nhẹ với chó mèo." },
  { id: "ngoc-ngan", name: "Ngọc ngân", latin: "Aglaonema (lá trắng xanh)", elements: ["kim", "moc"], why: "Lá đốm trắng bạc", light: "Chịu bóng", water: "Tuần một lần, giữ đất hơi ẩm.", folk: "Màu lá sáng, gợi sự thanh lịch, sáng sủa.", caution: "Nhựa gây kích ứng da và miệng." },
  { id: "bach-ma", name: "Bạch mã hoàng tử", latin: "Aglaonema (thân trắng)", elements: ["kim", "moc"], why: "Thân và gân lá trắng", light: "Chịu bóng", water: "Tuần một lần.", folk: "Dáng đứng thẳng, được xem là đường hoàng, tiến tới.", caution: "Nhựa gây kích ứng." },
  { id: "van-loc", name: "Vạn lộc", latin: "Aglaonema (lá đỏ hồng)", elements: ["hoa", "moc"], why: "Lá viền đỏ hồng", light: "Sáng gián tiếp", water: "Tuần một lần.", folk: "Tên gọi gắn với lộc, màu đỏ được ưa dùng dịp đầu năm.", caution: "Nhựa gây kích ứng." },
  { id: "hong-mon", name: "Hồng môn", latin: "Anthurium andraeanum", elements: ["hoa"], why: "Hoa đỏ", light: "Sáng gián tiếp", water: "2 lần mỗi tuần, tránh úng.", folk: "Hoa đỏ bền, gợi sự nhiệt huyết.", caution: "Nhựa gây kích ứng nếu nhai." },
  { id: "lan-y", name: "Lan ý", latin: "Spathiphyllum", elements: ["kim", "moc"], why: "Hoa trắng, lá xanh", light: "Chịu bóng", water: "Khi lá hơi rủ xuống; ưa ẩm.", folk: "Hoa trắng tinh, gợi sự bình an.", caution: "Độc với mèo; hạt phấn có thể gây dị ứng nhẹ." },
  { id: "kim-ngan", name: "Kim ngân", latin: "Pachira aquatica", elements: ["moc", "tho"], why: "Lá xanh, thân bện nâu", light: "Sáng gián tiếp", water: "Tuần một lần.", folk: "Thân bện vào nhau, gợi sự gắn kết và tích lũy.", caution: null },
  { id: "cau-tieu-tram", name: "Cau tiểu trâm", latin: "Chamaedorea elegans", elements: ["moc"], why: "Lá xanh mềm", light: "Chịu bóng", water: "Giữ đất ẩm nhẹ.", folk: "Dáng cọ nhỏ, gợi sự tươi mát.", caution: null },
  { id: "sen-da", name: "Sen đá", latin: "Echeveria và các loài mọng nước", elements: ["tho", "moc"], why: "Lá dày, nhiều màu vàng nâu xanh", light: "Cần nắng", water: "1–2 tuần một lần, rất ít.", folk: "Bền bỉ, sống lâu, gợi sự kiên định.", caution: "Thiếu nắng sẽ vươn dài và yếu; hợp bàn gần cửa sổ." },
  { id: "xuong-rong", name: "Xương rồng", latin: "Cactaceae", elements: ["tho", "moc"], why: "Thân mọng, sống trên đất khô", light: "Cần nắng", water: "2–3 tuần một lần.", folk: "Có người cho là che chắn; có người kiêng vì có gai. Tùy cảm nhận của bạn.", caution: "Gai nhọn; để xa lối đi." },
  { id: "lan-ho-diep", name: "Lan hồ điệp", latin: "Phalaenopsis", elements: ["kim", "hoa", "tho"], why: "Hành theo màu hoa: trắng Kim, đỏ hồng Hỏa, vàng Thổ", light: "Sáng gián tiếp", water: "Tuần một lần, không để đọng nước ở gốc lá.", folk: "Sang trọng, hoa lâu tàn; chọn màu hoa theo mệnh.", caution: null },
  { id: "thuong-xuan", name: "Thường xuân", latin: "Hedera helix", elements: ["moc"], why: "Lá xanh", light: "Sáng gián tiếp", water: "Giữ đất ẩm nhẹ.", folk: "Xanh quanh năm, gợi sự bền bỉ.", caution: "Lá và quả độc nếu ăn." },
  { id: "ngu-gia-bi", name: "Ngũ gia bì", latin: "Heptapleurum arboricola", elements: ["moc"], why: "Lá xanh xòe", light: "Sáng gián tiếp", water: "Tuần một lần.", folk: "Lá xòe như bàn tay, gợi sự che chở.", caution: "Độc nhẹ với thú cưng." },
];

/** Năm đang được đặt lên mặt tiền: trang chủ, danh mục và trang kết quả đều lấy từ đây. */
export const FEATURED_YEAR = 2027;

/** Tăng khi đổi cách tính điểm hay cách chọn đoạn văn. */
export const FORTUNE_ENGINE_VERSION = "1.0.0";
/** Tăng khi đổi nội dung diễn giải. */
export const FORTUNE_KNOWLEDGE_VERSION = "1.0.0";

export type AreaId = "su-nghiep" | "tien-bac" | "tinh-cam" | "suc-khoe";
export const AREA_IDS: AreaId[] = ["su-nghiep", "tien-bac", "tinh-cam", "suc-khoe"];
export const AREA_NAMES: Record<AreaId, string> = {
  "su-nghiep": "Sự nghiệp và công việc",
  "tien-bac": "Tiền bạc và tài lộc",
  "tinh-cam": "Tình cảm và gia đạo",
  "suc-khoe": "Sức khỏe và tinh thần",
};
export const AREA_SHORT: Record<AreaId, string> = { "su-nghiep": "Sự nghiệp", "tien-bac": "Tiền bạc", "tinh-cam": "Tình cảm", "suc-khoe": "Sức khỏe" };

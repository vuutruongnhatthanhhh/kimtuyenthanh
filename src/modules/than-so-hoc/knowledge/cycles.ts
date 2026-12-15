import type { ArrowId } from "../engine/compute";

/** Ban biên soạn Kim Tuyền Thanh diễn đạt lại cách hiểu phổ biến; mang tính gợi ý, không phải lời tiên đoán. */

export const PERSONAL_YEAR: Record<number, { theme: string; focus: string; advice: string }> = {
  1: { theme: "Khởi đầu", focus: "Năm mở ra chu kỳ chín năm mới: gieo hạt, bắt đầu dự án, định hướng lại bản thân.", advice: "Dám đặt mục tiêu mới và chủ động hành động; điều bạn khởi động năm nay sẽ đi cùng bạn nhiều năm." },
  2: { theme: "Kiên nhẫn và hợp tác", focus: "Hạt giống đang nảy mầm dưới đất. Năm của quan hệ, hợp tác, chi tiết và chờ đợi.", advice: "Nuôi dưỡng các mối quan hệ, lắng nghe nhiều hơn, đừng ép mọi việc đi nhanh." },
  3: { theme: "Biểu đạt và mở rộng", focus: "Năm của sáng tạo, giao lưu, niềm vui và thể hiện bản thân.", advice: "Chia sẻ ý tưởng, học thêm kỹ năng sáng tạo; giữ tập trung để năng lượng không bị phân tán." },
  4: { theme: "Xây nền", focus: "Năm làm việc chăm chỉ, sắp xếp lại, củng cố nền tảng công việc và tài chính.", advice: "Lập kế hoạch rõ, làm từng bước, chăm lo nếp sinh hoạt; công sức năm nay là nền cho những năm sau." },
  5: { theme: "Thay đổi", focus: "Năm của chuyển động: đi lại, đổi mới, cơ hội bất ngờ, phá vỡ thói quen cũ.", advice: "Mở lòng với trải nghiệm mới nhưng cân nhắc trước những quyết định lớn." },
  6: { theme: "Trách nhiệm và gia đình", focus: "Năm hướng về nhà, người thân, cộng đồng và những cam kết.", advice: "Dành thời gian cho người thân, chăm chút không gian sống; giúp người khác mà không quên mình." },
  7: { theme: "Suy ngẫm", focus: "Năm hướng vào trong: học hỏi, nghiên cứu, nghỉ ngơi, nhìn lại.", advice: "Cho mình khoảng lặng, đọc và học chuyên sâu; không cần chạy theo kết quả bên ngoài." },
  8: { theme: "Gặt hái và quản trị", focus: "Năm của thành tựu, trách nhiệm lớn, chuyện tiền bạc và vị trí.", advice: "Quản lý nguồn lực cẩn thận, dám nhận vai trò lớn; thành quả tương xứng với những gì đã gieo." },
  9: { theme: "Hoàn tất", focus: "Năm khép lại chu kỳ: dọn dẹp, buông bỏ, hoàn thành việc dang dở, cho đi.", advice: "Kết thúc những gì đã xong để chuẩn bị cho chu kỳ mới; tránh khởi động việc quá lớn." },
};

export const PINNACLE: Record<number, string> = {
  1: "Giai đoạn rèn tính tự lập: bạn được thúc đẩy đứng lên tự quyết và tự mở đường.",
  2: "Giai đoạn của hợp tác và kiên nhẫn: thành quả đến qua quan hệ và sự tinh tế.",
  3: "Giai đoạn của sáng tạo và biểu đạt: hợp để giao tiếp, nghệ thuật, mở rộng quan hệ.",
  4: "Giai đoạn xây nền: làm việc chăm chỉ, có kỷ luật, tạo dựng sự ổn định.",
  5: "Giai đoạn của thay đổi và tự do: nhiều trải nghiệm, di chuyển, cơ hội mới.",
  6: "Giai đoạn của trách nhiệm: gia đình, cộng đồng, chăm lo cho người khác.",
  7: "Giai đoạn hướng nội: học hỏi chuyên sâu, tìm hiểu bản thân và ý nghĩa sống.",
  8: "Giai đoạn của thành tựu: quản lý, tiền bạc, vị thế và trách nhiệm lớn.",
  9: "Giai đoạn của cống hiến: mở lòng, phục vụ, buông bỏ những gì không còn phù hợp.",
  11: "Giai đoạn của trực giác và cảm hứng: dễ được chú ý, hợp để truyền cảm hứng cho người khác.",
};

export const CHALLENGE: Record<number, string> = {
  0: "Thử thách của sự lựa chọn: bạn có nhiều khả năng, bài học là tự chọn hướng đi và chịu trách nhiệm với nó.",
  1: "Học cách tự tin khẳng định mình mà không áp đặt người khác.",
  2: "Học cách bớt nhạy cảm với lời người khác và tin vào giá trị của mình.",
  3: "Học cách bày tỏ cảm xúc và ý tưởng một cách cởi mở, không tự ti.",
  4: "Học sự kiên nhẫn, kỷ luật, làm đến nơi đến chốn mà không cứng nhắc.",
  5: "Học cách cân bằng giữa tự do và trách nhiệm, tránh bốc đồng.",
  6: "Học cách quan tâm mà không ôm đồm hay đòi hỏi sự hoàn hảo.",
  7: "Học cách tin tưởng và mở lòng, không khép mình vì hoài nghi.",
  8: "Học cách cân bằng giữa vật chất và tinh thần, dùng sức mạnh một cách công bằng.",
};

export const KARMIC_LESSON: Record<number, string> = {
  1: "Rèn sự tự tin và chủ động, dám đứng ra quyết định.",
  2: "Rèn sự kiên nhẫn, khéo léo và tinh thần hợp tác.",
  3: "Rèn khả năng bày tỏ bản thân và sự lạc quan.",
  4: "Rèn kỷ luật, tính tổ chức và sự bền bỉ.",
  5: "Rèn sự linh hoạt, dám thay đổi và đón nhận trải nghiệm mới.",
  6: "Rèn tinh thần trách nhiệm với gia đình và cộng đồng.",
  7: "Rèn chiều sâu suy nghĩ, khả năng tự học và tin vào trực giác.",
  8: "Rèn khả năng quản lý tiền bạc và nguồn lực.",
  9: "Rèn lòng bao dung và tầm nhìn vượt ra ngoài bản thân.",
};

/** Ý nghĩa từng ô trong biểu đồ ngày sinh (lưới 3×3). */
export const DIGIT: Record<number, { meaning: string; many: string; none: string }> = {
  1: { meaning: "khả năng diễn đạt bản thân", many: "Nói nhiều về mình, cá tính mạnh; cần học lắng nghe.", none: "Có thể khó nói ra suy nghĩ thật; viết ra là một cách luyện tập." },
  2: { meaning: "trực giác và sự nhạy cảm", many: "Rất nhạy cảm, dễ bị cảm xúc người khác chi phối.", none: "Có thể ít để ý cảm xúc tinh tế; quan sát người khác giúp bạn hiểu họ hơn." },
  3: { meaning: "trí nhớ và tư duy sáng tạo", many: "Đầu óc liên tục hoạt động, giàu tưởng tượng, đôi khi khó dừng suy nghĩ.", none: "Cần thêm thời gian để ghi nhớ và hình dung; ghi chép giúp ích nhiều." },
  4: { meaning: "sự thực tế và ngăn nắp", many: "Rất thực tế, giỏi làm tay; có thể cứng nhắc.", none: "Có thể thiếu tổ chức; một thói quen sắp xếp nhỏ sẽ tạo khác biệt." },
  5: { meaning: "cảm xúc và động lực", many: "Nhiều năng lượng, đầy nhiệt huyết, dễ nóng vội.", none: "Cần tìm động lực rõ ràng; mục tiêu cụ thể giúp bạn giữ lửa." },
  6: { meaning: "óc sáng tạo và tình yêu gia đình", many: "Gắn bó gia đình sâu sắc, có thể lo lắng nhiều.", none: "Có thể chưa quen thể hiện sự quan tâm; những việc nhỏ cho người thân rất có ý nghĩa." },
  7: { meaning: "bài học qua trải nghiệm", many: "Học hỏi qua nhiều trải nghiệm, đôi khi phải trả giá để hiểu.", none: "Có thể ngại trải nghiệm; thử điều mới giúp bạn trưởng thành nhanh hơn." },
  8: { meaning: "sự tỉ mỉ và độc lập", many: "Chú trọng chi tiết và nguyên tắc, rất tự lập.", none: "Có thể bỏ qua chi tiết; kiểm tra lại công việc là thói quen tốt." },
  9: { meaning: "lý tưởng và trách nhiệm", many: "Lý tưởng cao, có khi xa rời thực tế.", none: "Cần tìm một lý tưởng hay mục đích để gắn bó." },
};

/** Mũi tên trong biểu đồ ngày sinh: đủ ba số là điểm mạnh, trống cả ba là điều cần bù đắp. */
export const ARROW_TEXT: Record<ArrowId, { name: string; full: string; empty: string }> = {
  "1-2-3": { name: "Trục kế hoạch (1-2-3)", full: "Có khả năng lên kế hoạch và sắp xếp ý tưởng thành từng bước rõ ràng.", empty: "Ít gặp trong lá số hiện nay. Có thể cần học lên kế hoạch trước khi làm." },
  "4-5-6": { name: "Trục ý chí (4-5-6)", full: "Ý chí mạnh, quyết tâm theo đuổi mục tiêu đến cùng.", empty: "Dễ nản khi gặp trở ngại; đặt mục tiêu nhỏ và hoàn thành từng cái giúp xây ý chí." },
  "7-8-9": { name: "Trục hành động (7-8-9)", full: "Năng động, thích bắt tay vào việc, học qua làm.", empty: "Có thể chần chừ khi phải hành động; bắt đầu từ việc nhỏ nhất ngay hôm nay." },
  "1-4-7": { name: "Trục thực tế (1-4-7)", full: "Thực tế, khéo tay, giỏi biến ý tưởng thành việc cụ thể.", empty: "Có thể thiếu thực tế hoặc ngại việc tay chân; trải nghiệm thực hành giúp cân bằng." },
  "2-5-8": { name: "Trục cảm xúc (2-5-8)", full: "Cân bằng cảm xúc tốt, điềm tĩnh trước khó khăn.", empty: "Nhạy cảm, dễ tổn thương; nhận diện và gọi tên cảm xúc là bước đầu để cân bằng." },
  "3-6-9": { name: "Trục trí tuệ (3-6-9)", full: "Trí nhớ và tư duy tốt, học nhanh.", empty: "Có thể hay quên hoặc khó tập trung lâu; ghi chép và ôn lại giúp ích." },
  "1-5-9": { name: "Trục quyết tâm (1-5-9)", full: "Kiên trì, đã muốn là làm tới cùng.", empty: "Hay trì hoãn; chia việc lớn thành bước nhỏ và đặt hạn cụ thể." },
  "3-5-7": { name: "Trục tâm linh (3-5-7)", full: "Nhạy bén với thế giới tinh thần, có niềm tin và sự thấu cảm.", empty: "Có thể hoài nghi những gì chưa chứng minh; mở lòng giúp bạn thêm góc nhìn." },
};

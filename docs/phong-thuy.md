# Phong thủy nhà cửa

Module `src/modules/phong-thuy`, trường phái Bát Trạch. Mọi thứ chạy trên trình duyệt: không có server action, không lưu gì.

## Trang

| Đường dẫn | Nội dung |
| --- | --- |
| `/phong-thuy` | Giới thiệu, tám sao Bát Trạch, các không gian, bài viết |
| `/phong-thuy/xem-huong` | Nhập giới tính, ngày sinh, hướng nhà (chọn hướng hoặc số độ) và năm định làm nhà; kết quả hiện ngay bên dưới |
| `/phong-thuy/nguyen-tac` | Nguyên tắc bố trí cho 9 không gian, mỗi điều gồm quan niệm và lý do thực tế |
| `/phong-thuy/cung-menh` | Bảng cung phi nam, nữ, can chi, nạp âm cho năm 1940–2030 |
| `/phong-thuy/kien-thuc`, `/phong-thuy/kien-thuc/[slug]` | 7 bài kiến thức |

## Engine

`engine/bat-trach.ts`, dùng lại phần cung phi của `src/modules/tinh-duyen/engine/compute.ts` (`kuaNumber`, bảng Bát Trạch `kuaStar`, `isKimLau`, `tamTaiBranches`) và lịch âm của `src/modules/lich`:

- Năm sinh đổi sang năm âm lịch theo giờ Việt Nam (sinh trước Tết tính năm trước).
- Tám hướng theo Hậu Thiên; `readDegree` đổi số độ ra hướng và 24 sơn, cảnh báo khi cách ranh giới hai cung dưới 3°.
- Hướng nhà xét theo cung phi gia chủ (sao của hướng nhà); hướng tọa cho ra trạch quái và nhóm Đông/Tây tứ trạch.
- Gợi ý bố trí: cửa, giường, bàn làm việc, bàn học, bàn thờ ở hướng tốt; bếp theo “tọa hung hướng cát”; nhà vệ sinh, kho ở khu hướng kém.
- Màu sắc theo hành của mệnh nạp âm: bản mệnh, tương sinh, hành khắc.
- Năm làm nhà: tuổi mụ, Kim Lâu (chia 9 dư 1, 3, 6, 8), Hoang Ốc (sáu cung, tuổi chẵn chục ở cung thứ chục − 1 rồi đếm tiếp), Tam Tai.

Test (`tests/phong-thuy.test.ts`): số độ và 24 sơn, cảnh báo ranh giới, mỗi cung có bốn hướng tốt cùng nhóm, bảng cung Khảm, ranh giới Tết, đánh giá một ngôi nhà cụ thể, Hoang Ốc và Tam Tai.

## Nội dung

Viết theo giọng tham khảo. Tên các sao và cung Hoang Ốc được giữ nguyên, nhưng phần giải thích không đoán bệnh tật, tai nạn, tuổi thọ hay con cái. Không khuyên mua vật phẩm “hóa giải”. Năm làm nhà ghi rõ là tục lệ.

Một số điểm có nhiều cách hiểu giữa các trường phái (cách xác định hướng bếp, hướng của căn hộ chung cư, giờ Tý thuộc ngày nào, cách đếm Hoang Ốc); bài viết ghi rõ cách Kim Tuyền Thanh chọn. Nên nhờ người am hiểu phong thủy đối chiếu trước khi coi là chuẩn.

## Riêng tư

Ngày sinh chỉ nằm trong state React: không vào URL, localStorage, log hay dịch vụ bên ngoài.

## Còn thiếu

Lưu kết quả vào tài khoản; vẽ mặt bằng nhà và chia cung trên mặt bằng; Huyền Không Phi Tinh; xem cho nhiều người trong một nhà; la bàn bằng cảm biến điện thoại.

# Tình duyên – Hôn nhân

Module `src/modules/tinh-duyen`, phiên bản bộ so `COMPAT_ENGINE_VERSION` = 1.0.0.

## Nguyên tắc

- Không chấm điểm, không kết luận "hợp" hay "không hợp". Mỗi phép xem trả về một quan hệ, kèm căn cứ (can chi, quẻ, con số) để người dùng tự kiểm.
- Không dự đoán ly hôn, ngoại tình, con cái hay tuổi thọ. Tên sao Bát trạch được giữ nguyên nhưng có chú thích là tên gọi truyền thống.
- Ngày sinh hai người đi qua server action `createCompatibility` (giới hạn tần suất, không log, không lưu), kết quả giữ trong React context và mất khi tải lại. `/tinh-duyen/ket-qua` có `noindex`.

## Các phép xem

| Phép xem | Dữ liệu | Quy ước |
| --- | --- | --- |
| Nạp âm | Năm âm lịch (đổi tại Tết) | Sinh, khắc, bình hòa theo hành nạp âm |
| Thiên can năm | Can năm âm lịch | Ngũ hợp, tương xung (Giáp Canh, Ất Tân, Bính Nhâm, Đinh Quý), cùng can |
| Địa chi năm | Chi năm âm lịch | Tam hợp, lục hợp, lục xung, lục hại, tương phá, tam hình, Tý Mão hình, tự hình |
| Cung phi | Năm âm lịch, giới tính | Chu kỳ 9 năm: năm 1990 nam Khảm (1), nữ quái số 5. Số 5: nam Khôn, nữ Cấn. Bảng Bát trạch 8×8 |
| Bát Tự | Ngày giờ sinh dương lịch | Dùng `computeBazi` (tiết khí). Nhật chủ: sinh khắc và ngũ hợp; địa chi ngày (cung phối ngẫu): như địa chi năm; ngũ hành bổ trợ: hành chiếm ≥ 1/4 số chữ (kể cả tàng can) của người này thuộc nhóm hữu ích của người kia |
| Thần số học | Ngày sinh | Nhóm số chủ đạo 1-5-7, 2-4-8, 3-6-9 (số Master quy về gốc); năm cá nhân |
| Năm cưới | Năm âm lịch | Kim Lâu (chỉ người nữ, tuổi mụ chia 9 dư 1, 3, 6, 8), Tam tai, năm xung tuổi; 6 năm kể từ năm hiện tại |

Giờ sinh nhập theo giờ địa chi, lấy mốc giữa giờ (ví dụ Tỵ là 10:30); giờ Tý là 00:30.

## Kiểm thử

`src/modules/tinh-duyen/tests/tinh-duyen.test.ts`: bảng cung phi phổ biến và đối chiếu với công thức chữ số cho mọi năm 1900–2099, tính đối xứng của bảng Bát trạch, quan hệ can chi, Tam tai, Kim Lâu, đổi năm âm lịch trước Tết. E2E trong `tests/e2e/app.spec.ts`.

## Còn thiếu

- So cung Mệnh và Phu Thê của hai lá số Tử Vi.
- Lưu kết quả vào tài khoản.

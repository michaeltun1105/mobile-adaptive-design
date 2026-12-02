# mobile-design

Bộ công cụ cho Claude làm việc với thiết kế mobile trong Figma: dựng design system, làm bản Android (điện thoại / gập / tablet), bản iPhone Duo, chuyển iOS sang Android và kiểm tra khả năng tiếp cận (accessibility).

**Yêu cầu:** đã kết nối **Figma connector**; với bản Android, file Figma cần thêm thư viện **Material 3 Design Kit** (Assets → Libraries).

## Các skill

| Skill | Dùng khi | Ví dụ câu nhắn |
|---|---|---|
| `setup-system` | Lần đầu làm với một sản phẩm / file, hoặc đổi màu brand, font, icon | "setup system cho file này", "tạo theme từ màu #0096D6" |
| `build-android` | Làm bản Android Compact / Medium / Expanded | "làm bản tablet cho màn này <link>" |
| `build-iphone-duo` | Làm bản iPhone Duo (màn ngoài / màn trong) | "làm bản Duo cho màn này <link>" |
| `convert-ios-to-android` | Chỉ chuyển màn iPhone sang Android điện thoại | "chuyển màn iOS này sang Android <link>" |
| `build-android-car` | Đưa app lên màn hình xe (Android Auto / Android Automotive): xét nhóm app được phép, lên luồng ≤ 5 bước, dựng màn từ bộ Car App Templates | "làm bản Android Auto cho app này <link>" |
| `build-carplay` | Đưa app iPhone lên Apple CarPlay: chọn nhóm app (entitlement), lên luồng theo giới hạn độ sâu của nhóm, dựng màn tham khảo sáng/tối và widget trên xe | "làm bản CarPlay cho app này <link>" |
| `build-store-screenshots` | Ảnh App Store / Google Play: nghiên cứu nhóm app, storyboard + câu chữ, concept (có thể dùng ảnh nền Figma AI), dựng bộ ảnh sửa được trong Figma đúng cỡ store — gồm ảnh máy gập bắt buộc trên Play từ 4/2027 | "làm ảnh App Store cho app này <link>" |
| `check-accessibility` | Kiểm tra tương phản, chữ phóng to, vùng chạm, màu/chữ chưa gắn biến | "kiểm tra accessibility <link>" |

Có thể gõ lệnh (ví dụ `/mobile-design:check-accessibility <link>`) hoặc nhắn bình thường — Claude tự chọn skill.

## Cách nhớ tên

1. **setup** = dựng nền
2. **build** = làm bản mới
3. **convert** = chuyển đổi
4. **check** = kiểm tra.

Gõ `/` rồi gõ chữ đầu là ra đúng nhóm.

## Cách dùng

1. **Lần đầu cho mỗi sản phẩm:** `setup-system` hỏi 3 câu — **platform** → **theme** (màu brand, font tiêu đề / nội dung) → **icon**. Claude dựng màu Light/Dark, thang chữ (có chế độ chữ to), bộ icon, rồi **lưu vào file Figma** (kèm frame `_Design system · <Sản phẩm>` để team xem).
2. **Các lần sau:** mọi skill tự đọc system đã lưu, **không hỏi lại**. Muốn đổi thì nhắn "đổi màu brand…", "đổi font…".
3. Mỗi lần build xong, Claude tự chạy kiểm tra tương phản và chữ to.

## Mẹo tiết kiệm token

- Mỗi file / tính năng một **session mới**.
- Gửi link đúng **màn hoặc section**, không gửi cả page.
- Không cần gửi ảnh chụp nếu đã có link.
- Nhắn "**chỉ trả lời, chưa cần làm gì**" khi chỉ cần tư vấn.



4. Mở pull request → merge.

Cấu trúc: mỗi skill có `SKILL.md` (quy trình ngắn), `references/` (đọc khi cần), `scripts/` (đoạn code Figma dùng lại, chỉ điền PARAMS). Không có giá trị riêng của sản phẩm nào trong plugin — màu, font, icon luôn lấy từ system đã lưu trong từng file.

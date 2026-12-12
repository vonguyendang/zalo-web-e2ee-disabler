# 🔓 Zalo Web - E2EE Disabler (Tắt Mã Hóa Đầu Cuối)

Một Tampermonkey / Violentmonkey userscript siêu nhẹ giúp **tắt tính năng Mã hóa đầu cuối (E2EE)** cho các cuộc trò chuyện cá nhân (1-1) và nhóm trên **Zalo Web** mà **không làm mất lịch sử tin nhắn cũ** và không cần cài đặt phần mềm bên thứ ba.

[![Cài đặt ngay (1-Click Install)](https://img.shields.io/badge/C%C3%A0i%20%C4%91%E1%BA%B7t%20ngay-1--Click%20Install-0068ff?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://raw.githubusercontent.com/vonguyendang/zalo-web-e2ee-disabler/main/zalo-e2ee-disabler.user.js)

---

## ✨ Tính năng nổi bật
- **1-Click cài đặt & thao tác:** Bấm nút cài đặt trực tiếp vào Tampermonkey / Violentmonkey; tự động nhận diện cuộc trò chuyện đang mở trên Zalo Web.
- **Bảo toàn dữ liệu:** Gọi trực tiếp hàm hạ cấp E2EE nội bộ (`disableE2ee`) của Zalo Web, giữ nguyên 100% tin nhắn, hình ảnh và file cũ.
- **Tự động cập nhật:** Tích hợp `@updateURL` và `@downloadURL` để nhận bản vá mới nhất từ GitHub.
- **An toàn & Minh bạch:** Mã nguồn mở 100%, chạy hoàn toàn cục bộ trên trình duyệt của bạn, không thu thập cookie, token hay dữ liệu cá nhân.

---

## 🚀 Hướng dẫn cài đặt (Bấm nút xài ngay)

### Bước 1: Cài đặt trình quản lý Userscript
Cài đặt một trong hai tiện ích mở rộng sau cho trình duyệt của bạn (Chrome, Edge, Firefox, Brave...):
- [Tampermonkey](https://www.tampermonkey.net/) *(Khuyên dùng)*
- [Violentmonkey](https://violentmonkey.github.io/)

> **Lưu ý cho Chrome / Edge (Manifest V3):** Nếu dùng Tampermonkey bản mới, hãy bật **Developer Mode** (Chế độ dành cho nhà phát triển) trong trang `chrome://extensions/` để Tampermonkey có quyền chạy script.

### Bước 2: Cài đặt Script chỉ với 1 cú nhấp chuột
1. Bấm vào nút bên dưới:
   👉 **[BẤM VÀO ĐÂY ĐỂ CÀI ĐẶT NGAY](https://raw.githubusercontent.com/vonguyendang/zalo-web-e2ee-disabler/main/zalo-e2ee-disabler.user.js)**
2. Trình duyệt sẽ tự động mở tab xác nhận của Tampermonkey / Violentmonkey -> bấm **Install (Cài đặt)**.

<details>
<summary>Hoặc cài đặt thủ công (nếu không tự động mở tab cài đặt)</summary>

1. Mở file [`zalo-e2ee-disabler.user.js`](./zalo-e2ee-disabler.user.js) trong repository này.
2. Sao chép toàn bộ mã nguồn -> mở bảng điều khiển của Tampermonkey -> chọn **Tạo script mới (Create a new script)**.
3. Dán mã nguồn vào và nhấn **`Ctrl + S`** (hoặc `Cmd + S` trên macOS) để lưu lại.

</details>

---

## 📖 Hướng dẫn sử dụng

1. Truy cập [Zalo Web](https://chat.zalo.me/) (hoặc nhấn `F5` / `Cmd + R` tải lại trang nếu đã mở sẵn).
2. Bấm mở cuộc trò chuyện cần kiểm tra hoặc tắt E2EE. Nhìn ở **góc dưới bên trái màn hình**:

| Trạng thái nút | Ý nghĩa | Hành động |
| :--- | :--- | :--- |
| 🔵 `🔓 Tắt E2EE (Bấm vào 1 chat)` | Chưa chọn cuộc trò chuyện nào | Bấm mở một cuộc trò chuyện bất kỳ |
| ⚪ `🔒 E2EE: Đang tắt` | Cuộc trò chuyện bình thường (không bật E2EE) | Không cần làm gì |
| 🟠 `🔓 Tắt E2EE (uid...)` | Cuộc trò chuyện **đang bật** mã hóa đầu cuối | Bấm thẳng vào nút này để tắt |

3. Sau khi bấm vào **nút màu cam** -> chọn **OK** -> đợi thông báo **`✅ Đã tắt thành công!`** là hoàn tất.

> **💡 Khuyến nghị bảo mật:** Sau khi đã tắt E2EE xong cho các cuộc trò chuyện cần thiết, bạn nên mở tiện ích Tampermonkey trên thanh công cụ trình duyệt và gạt công tắc **tắt script** cho đến khi cần dùng lại.

---

## 🛠️ Cơ chế hoạt động (Dành cho người thích tìm hiểu)
1. Script chạy ở giai đoạn `document-start` và theo dõi `webpackJsonp` của Zalo Web.
2. Khi module quản lý E2EE được khởi tạo, script hook một lần duy nhất vào `getEnableE2ee` để lấy tham chiếu `e2eeManager` và `uid` của cuộc trò chuyện đang mở, sau đó **khôi phục ngay `Function.prototype.call`** về nguyên bản để không ảnh hưởng hiệu năng.
3. Khi bạn bấm nút xác nhận, script gọi `e2eeManager.disableE2ee(currentTargetUid, 1)` — đây là API nội bộ chính thức của Zalo Web dùng để hạ cấp hội thoại về trạng thái thường.

## ❓ Xử lý sự cố thường gặp
- **Không thấy nút ở góc dưới bên trái:** Kiểm tra xem Tampermonkey đã bật script chưa, đã bật Developer Mode trên Chrome chưa, sau đó nhấn `F5` tải lại `chat.zalo.me`.
- **Nút luôn hiện màu xanh dương dù đã bấm vào chat:** Thử chuyển sang một cuộc trò chuyện khác rồi bấm lại vào cuộc trò chuyện cần tắt để Zalo kích hoạt hàm kiểm tra E2EE.
- **Báo lỗi `❌ Lỗi tắt E2EE`:** Mở DevTools (`F12` -> tab `Console`) để xem chi tiết lỗi (thường do mất kết nối mạng hoặc phiên đăng nhập Zalo Web đã hết hạn).

---

## ⚠️ Miễn trừ trách nhiệm (Disclaimer)
Dự án này được chia sẻ nhằm mục đích học tập và hỗ trợ người dùng quản lý trải nghiệm cá nhân. Công cụ hoạt động bằng cách tương tác với giao diện phía client của Zalo Web và không liên kết với VNG/Zalo. Người dùng tự chịu trách nhiệm khi sử dụng.

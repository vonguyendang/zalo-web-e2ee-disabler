# 🔓 Zalo Web - E2EE Disabler (Tắt Mã Hóa Đầu Cuối)

Một Tampermonkey / Violentmonkey userscript siêu nhẹ giúp **tắt tính năng Mã hóa đầu cuối (E2EE)** cho các cuộc trò chuyện cá nhân (1-1) và nhóm trên **Zalo Web** mà **không làm mất lịch sử tin nhắn cũ** và không cần cài đặt phần mềm bên thứ ba.

## ✨ Tính năng nổi bật
- **1-Click thao tác:** Tự động nhận diện cuộc trò chuyện đang mở và hiển thị nút bấm trực quan ngay trên giao diện Zalo Web.
- **Bảo toàn dữ liệu:** Gọi trực tiếp hàm hạ cấp E2EE nội bộ (`disableE2ee`) của Zalo Web, giữ nguyên 100% tin nhắn, hình ảnh và file cũ.
- **An toàn & Minh bạch:** Mã nguồn mở 100%, chạy hoàn toàn cục bộ trên trình duyệt của bạn, không thu thập cookie hay token.

## 🚀 Hướng dẫn cài đặt & Sử dụng

### Bước 1: Cài đặt trình quản lý Userscript
Cài đặt một trong hai tiện ích mở rộng sau cho trình duyệt của bạn (Chrome, Edge, Firefox, Brave...):
- [Tampermonkey](https://www.tampermonkey.net/)
- [Violentmonkey](https://violentmonkey.github.io/)

### Bước 2: Cài đặt Script
1. Mở file `zalo-e2ee-disabler.user.js` trong repository này.
2. Sao chép toàn bộ mã nguồn -> mở bảng điều khiển của Tampermonkey -> chọn **Tạo script mới (Create a new script)**.
3. Dán mã nguồn vào và nhấn **`Ctrl + S`** để lưu lại.

### Bước 3: Tắt mã hóa đầu cuối
1. Truy cập [Zalo Web](https://chat.zalo.me/) (hoặc nhấn `F5` tải lại trang nếu đã mở sẵn).
2. Bấm mở cuộc trò chuyện cần tắt E2EE. Nhìn ở **góc dưới bên trái màn hình**:
   - **Nút màu xám (`🔒 E2EE: Đang tắt`):** Cuộc trò chuyện đang ở trạng thái bình thường.
   - **Nút màu cam (`🔓 Tắt E2EE (...)`):** Cuộc trò chuyện đang bật mã hóa đầu cuối.
3. Bấm thẳng vào **nút màu cam** -> chọn **OK** -> Đợi thông báo `✅ Đã tắt thành công!` là hoàn tất.

> **💡 Khuyến nghị bảo mật:** Sau khi đã tắt E2EE xong cho các cuộc trò chuyện cần thiết, bạn nên mở tiện ích Tampermonkey và gạt công tắc **tắt script** cho đến khi cần dùng lại.

## ⚠️ Miễn trừ trách nhiệm (Disclaimer)
Dự án này được chia sẻ nhằm mục đích học tập và hỗ trợ người dùng quản lý trải nghiệm cá nhân. Công cụ hoạt động bằng cách tương tác với giao diện phía client của Zalo Web và không liên kết với VNG/Zalo. Người dùng tự chịu trách nhiệm khi sử dụng.

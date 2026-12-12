// ==UserScript==
// @name         Zalo Web - Tắt Mã Hóa Đầu Cuối (E2EE) Nhanh
// @namespace    http://tampermonkey.net
// @version      1.2
// @description  Thêm nút tắt E2EE nhanh cho cuộc trò chuyện đang mở trên Zalo Web mà không làm mất tin nhắn cũ
// @author       @vonguyendang
// @match        https://*.zalo.me/*
// @grant        unsafeWindow
// @run-at       document-start
// @updateURL    https://raw.githubusercontent.com/vonguyendang/zalo-web-e2ee-disabler/main/zalo-e2ee-disabler.user.js
// @downloadURL  https://raw.githubusercontent.com/vonguyendang/zalo-web-e2ee-disabler/main/zalo-e2ee-disabler.user.js
// ==/UserScript==

/* ==============================================================================
 * HƯỚNG DẪN SỬ DỤNG NHANH
 * ==============================================================================
 * 1. Cài đặt: Dán toàn bộ code này vào Tampermonkey -> nhấn Ctrl + S để lưu.
 * 2. Khởi động: Mở (hoặc nhấn F5 tải lại) trang chat.zalo.me. Nhìn góc dưới
 *    bên trái màn hình sẽ thấy nút bấm nhỏ.
 * 3. Nhận diện hội thoại: Bấm chuột mở cuộc trò chuyện cần kiểm tra/tắt:
 *    - Nút hiện MÀU XÁM ("🔒 E2EE: Đang tắt"): Hội thoại bình thường, không cần làm gì.
 *    - Nút hiện MÀU CAM ("🔓 Tắt E2EE (...)"): Hội thoại đang bật mã hóa đầu cuối.
 * 4. Thao tác tắt: Bấm thẳng vào NÚT MÀU CAM -> chọn OK -> Đợi 2 giây hiện
 *    "✅ Đã tắt thành công!" là hoàn tất (giữ nguyên 100% tin nhắn cũ).
 * 5. Bảo mật (Khuyên dùng): Sau khi tắt xong, bấm vào biểu tượng Tampermonkey
 *    trên thanh công cụ trình duyệt và gạt công tắc TẮT script này cho đến khi
 *    cần dùng lại.
 * ============================================================================== */

(function() {
    'use strict';

    const win = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
    let e2eeManager = null;
    let currentTargetUid = null;
    let isHooked = false;
    let isCallPatched = false;
    let isProcessing = false;

    // 1. Tạo giao diện nút bấm nổi siêu gọn ở góc dưới bên trái
    function createUI() {
        if (!document.body || document.getElementById('zalo-e2ee-off-btn')) return;

        const btn = document.createElement('button');
        btn.id = 'zalo-e2ee-off-btn';
        btn.innerText = '🔓 Tắt E2EE (Bấm vào 1 chat)';
        btn.title = 'Bấm vào một cuộc trò chuyện để kiểm tra trạng thái E2EE';
        Object.assign(btn.style, {
            position: 'fixed',
            bottom: '15px',
            left: '70px',
            zIndex: '999999',
            padding: '8px 12px',
            backgroundColor: '#0068ff',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            fontSize: '12px',
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
            opacity: '0.85',
            transition: 'all 0.2s'
        });

        btn.onmouseenter = () => btn.style.opacity = '1';
        btn.onmouseleave = () => btn.style.opacity = '0.85';

        btn.onclick = async () => {
            if (isProcessing) return;

            if (!e2eeManager || !currentTargetUid) {
                alert('Chưa nhận diện được cuộc trò chuyện nào!\nHãy bấm chuột mở cuộc trò chuyện đang bật E2EE rồi bấm lại nút này.');
                return;
            }

            const isEncrypted = typeof e2eeManager.isOnE2ee === 'function' ? e2eeManager.isOnE2ee(currentTargetUid) : true;
            if (!isEncrypted) {
                alert(`Cuộc trò chuyện này (ID: ${currentTargetUid}) hiện KHÔNG bật mã hóa đầu cuối!`);
                return;
            }

            const confirmOff = confirm(`Bạn có chắc muốn TẮT mã hóa đầu cuối cho ID: ${currentTargetUid}?\n(Toàn bộ tin nhắn cũ vẫn được giữ nguyên)`);
            if (!confirmOff) return;

            isProcessing = true;
            btn.disabled = true;
            try {
                btn.innerText = '⏳ Đang tắt...';
                await e2eeManager.disableE2ee(currentTargetUid, 1);
                btn.innerText = '✅ Đã tắt thành công!';
                btn.style.backgroundColor = '#28a745';
                setTimeout(() => {
                    updateButtonStatus(currentTargetUid);
                }, 3000);
            } catch (err) {
                console.error('[Zalo E2EE Off Error]:', err);
                alert('Có lỗi xảy ra khi gửi lệnh tắt! Xem chi tiết trong Console (F12).');
                btn.innerText = '❌ Lỗi tắt E2EE';
                btn.style.backgroundColor = '#dc3545';
                setTimeout(() => {
                    updateButtonStatus(currentTargetUid);
                }, 3000);
            } finally {
                isProcessing = false;
                btn.disabled = false;
            }
        };

        document.body.appendChild(btn);
    }

    function updateButtonStatus(uid) {
        const btn = document.getElementById('zalo-e2ee-off-btn');
        if (!btn || !e2eeManager) return;

        const isOn = e2eeManager.isOnE2ee(uid);
        if (isOn) {
            btn.innerText = `🔓 Tắt E2EE (${uid.slice(0, 6)}...)`;
            btn.style.backgroundColor = '#e65100'; // Màu cam nổi bật khi hội thoại đang bật E2EE
        } else {
            btn.innerText = '🔒 E2EE: Đang tắt';
            btn.style.backgroundColor = '#6c757d'; // Màu xám khi hội thoại bình thường
        }
    }

    // 2. Móc nối (Hook) vào hàm getEnableE2ee khi Zalo tải xong chunk JS
    const hookInterval = setInterval(() => {
        if (isHooked) {
            clearInterval(hookInterval);
            return;
        }

        if (!isCallPatched && win.webpackJsonp && Array.isArray(win.webpackJsonp)) {
            isCallPatched = true;
            try {
                const origCall = Function.prototype.call;
                Function.prototype.call = function(...args) {
                    const res = origCall.apply(this, args);
                    if (!isHooked && args[0] && typeof args[0] === 'object' && typeof args[0].getEnableE2ee === 'function' && typeof args[0].disableE2ee === 'function') {
                        isHooked = true;
                        Function.prototype.call = origCall; // Khôi phục nguyên trạng ngay để giữ hiệu năng
                        clearInterval(hookInterval);

                        const targetObj = args[0];
                        const origGetEnable = targetObj.getEnableE2ee;

                        targetObj.getEnableE2ee = function(uid) {
                            e2eeManager = this;
                            if (uid && typeof uid === 'string') {
                                currentTargetUid = uid;
                                updateButtonStatus(uid);
                            }
                            return origGetEnable.apply(this, arguments);
                        };
                        console.log('[Zalo E2EE Tool] Đã kết nối thành công với E2EE Manager!');
                    }
                    return res;
                };
            } catch (e) {
                isCallPatched = false;
            }
        }
    }, 500);

    // Khởi tạo nút bấm khi trang tải xong
    if (document.readyState === 'loading') {
        window.addEventListener('DOMContentLoaded', () => setTimeout(createUI, 2000));
    } else {
        setTimeout(createUI, 2000);
    }
})();

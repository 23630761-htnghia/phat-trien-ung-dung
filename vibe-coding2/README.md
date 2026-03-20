# LibraryHub - Vibe Coding 2

Ứng dụng web quản lý thư viện phục vụ bài tập `vibe-coding-2`.

## Cách chạy

1. Mở `index.html` bằng trình duyệt.
2. Đăng nhập bằng tài khoản demo:
   - Admin: `admin / admin123`
   - Thủ thư: `thuthu / 123456`

## Chức năng đã có

- Đăng nhập hệ thống theo vai trò `admin` và `librarian`
- Quản lý thẻ độc giả: thêm, sửa, xóa, in thẻ demo
- Quản lý chuyên ngành
- Quản lý đầu sách
- Quản lý bản sao sách
- Lập phiếu mượn sách theo ràng buộc nghiệp vụ
- Ghi nhận trả sách và cập nhật tình trạng sách
- Quản lý nhân viên và tài khoản cho admin
- Báo cáo đầu sách được mượn nhiều và độc giả chưa trả sách
- Dữ liệu mẫu + lưu bằng `localStorage`

## Ràng buộc nghiệp vụ đã xử lý

- Người dùng phải đăng nhập trước khi thao tác.
- Mỗi độc giả tại một thời điểm chỉ được mượn 1 cuốn sách.
- Chỉ mượn được bản sao có trạng thái `available`.
- Không xóa độc giả nếu đang có phiếu mượn mở.
- Không xóa chuyên ngành nếu vẫn còn đầu sách.
- Không xóa đầu sách nếu vẫn còn bản sao.
- Admin mới quản lý được nhân viên.

## Ghi chú

- Ứng dụng dùng `HTML + CSS + JavaScript` thuần để chạy offline, phù hợp demo nhanh và nộp bài.
- Nút `Khôi phục dữ liệu mẫu` giúp reset về trạng thái ban đầu.

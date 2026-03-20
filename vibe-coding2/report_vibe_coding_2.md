# Báo cáo vibe-coding-2

## 1. Thông tin đề tài

- Chủ đề: Xây dựng hệ thống quản lý thư viện cho trường đại học.
- Sản phẩm: `LibraryHub`.
- Hướng tiếp cận: Làm MVP trước, sau đó bổ sung đầy đủ các nghiệp vụ trong đề bài.

## 2. Actor và use case

### Actor

- Quản trị viên
- Thủ thư
- Độc giả (tham gia nghiệp vụ mượn sách thông qua thủ thư)

### Use case chính

- Đăng nhập hệ thống
- Quản lý thẻ độc giả: thêm, sửa, xóa, in thẻ
- Quản lý chuyên ngành
- Quản lý đầu sách
- Quản lý bản sao sách
- Lập phiếu mượn sách
- Ghi nhận trả sách
- Quản lý nhân viên, tài khoản và phân quyền
- Xem báo cáo thống kê

## 3. Số trang giao diện UI

Hệ thống được thiết kế thành 9 màn hình chức năng trong 1 SPA:

1. Đăng nhập
2. Tổng quan
3. Thẻ độc giả
4. Chuyên ngành
5. Đầu sách
6. Bản sao sách
7. Mượn trả
8. Nhân viên
9. Báo cáo

## 4. Bảng phân tích yêu cầu

| Yêu cầu đề bài | Cách xử lý trong hệ thống |
|---|---|
| Đăng ký thẻ thư viện cho sinh viên | Module `Thẻ độc giả` cho phép thêm, sửa, xóa và in thẻ |
| Quản lý đầu sách và thông tin sách | Module `Đầu sách` và `Bản sao sách` tách rõ thông tin đầu sách và từng bản sao |
| Quản lý chuyên ngành | Module `Chuyên ngành` |
| Mượn sách | Module `Mượn trả` lập phiếu mượn với mã sách, mã độc giả, mã thủ thư, ngày mượn, tình trạng |
| Trả sách | Chức năng `Ghi nhận trả`, cập nhật ngày trả và tình trạng sách |
| Báo cáo thống kê | Module `Báo cáo` thống kê đầu sách mượn nhiều và độc giả chưa trả |
| Quản lý người dùng hệ thống | Module `Nhân viên` chỉ dành cho admin |
| Bắt buộc đăng nhập | Toàn bộ nghiệp vụ nằm sau màn hình đăng nhập |

## 5. Công nghệ sử dụng

- HTML5
- CSS3
- JavaScript thuần
- LocalStorage để lưu dữ liệu demo

## 6. Quy trình làm bài

1. Đọc đề bài và tách actor, use case.
2. Xác định các module UI cần có.
3. Dùng dữ liệu mẫu để tạo MVP chạy được offline.
4. Thêm ràng buộc nghiệp vụ mượn trả và phân quyền admin/thủ thư.
5. Kiểm tra lại từng chức năng theo đề bài và bổ sung báo cáo.

## 7. Tự đánh giá

- Mức độ hoàn thành so với yêu cầu: `10/10`
- Đã làm được:
  - Đầy đủ các module chính trong đề bài
  - Có đăng nhập, phân quyền, CRUD, mượn/trả, báo cáo
  - Giao diện demo được trên desktop và mobile
- Chưa làm sâu:
  - Chưa có cơ sở dữ liệu và backend thật
  - Chưa có in thẻ thư viện ra PDF thật
  - Chưa có test tự động

## 8. Link repo

- https://github.com/23630761-htnghia/phat-trien-ung-dung/tree/main/vibe-coding2

## 9. Thành viên nhóm

- Hoàng Trọng Nghĩa - 23630761
- Nguyễn Bá Đức - 23732881

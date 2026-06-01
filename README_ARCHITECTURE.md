# 📚 TỔNG QUAN KIẾN TRÚC DỰ ÁN & CƠ SỞ DỮ LIỆU EBOOK E-COMMERCE

Tài liệu này giải thích chi tiết cấu trúc thư mục, các file quan trọng trong dự án và cấu trúc 6 bảng cơ sở dữ liệu cốt lõi của hệ thống.

---

## PHẦN 1: TỔNG QUAN 6 BẢNG CƠ SỞ DỮ LIỆU (DATABASE SCHEMA)
6 bảng dữ liệu này chính là bộ xương sống của toàn bộ hệ thống Ebook E-commerce, được lưu trữ trong file `ebook.db`.

### 👤 1. Bảng `Users` (Người dùng)
- **Nhiệm vụ**: Quản lý toàn bộ tài khoản trên hệ thống. 
- **Lưu trữ gì**: Bất kỳ ai đăng ký tài khoản đều được lưu vào đây (Họ tên, SĐT, Email, Mật khẩu, Ngày sinh). Nó cũng chứa cột `user_is_admin` để phân biệt ai là Khách hàng bình thường và ai là Quản trị viên (Admin).

### 📖 2. Bảng `Books` (Sách/Sản phẩm)
- **Nhiệm vụ**: Là kho hàng của bạn.
- **Lưu trữ gì**: Thông tin chi tiết của mỗi cuốn sách đang bán (Tên sách, Tác giả, Thể loại, Giá tiền, Hình ảnh URL, và Số lượng còn tồn kho `stock_quantity`).

### 🛒 3. Bảng `Carts` (Giỏ hàng)
- **Nhiệm vụ**: Đại diện cho "chiếc giỏ siêu thị" của mỗi người. 
- **Lưu trữ gì**: Mỗi một `User` sẽ được cấp cho duy nhất 1 mã Giỏ hàng (`cart_id`). Bảng này chỉ lưu thông tin tổng quát như: tổng số lượng sách trong giỏ và tổng số tiền hiện tại.

### 🛍️ 4. Bảng `Cart_Items` (Chi tiết Giỏ hàng)
- **Nhiệm vụ**: Chứa những cuốn sách cụ thể đang nằm bên trong cái giỏ hàng kia.
- **Lưu trữ gì**: Giỏ hàng số mấy (`cart_id`) + đang chứa sách gì (`book_id`) + số lượng bao nhiêu (`quantity`) + mức giá lúc bỏ vào giỏ.

### 📦 5. Bảng `Orders` (Đơn hàng)
- **Nhiệm vụ**: Quản lý các đơn hàng đã được chốt (sau khi bấm nút Đặt Hàng/Thanh Toán).
- **Lưu trữ gì**: Bảng này như tờ hóa đơn tổng quát. Nó lưu: Đơn hàng của ai, Tên/SĐT người nhận, Địa chỉ giao đến đâu, Tổng tiền hóa đơn, và Trạng thái thanh toán (đã thanh toán ZaloPay hay trả tiền mặt COD).

### 📋 6. Bảng `Order_Items` (Chi tiết Đơn hàng)
- **Nhiệm vụ**: Liệt kê chi tiết những món hàng được mua trong một Hóa đơn cụ thể.
- **Lưu trữ gì**: Dữ liệu bất di bất dịch của Hóa đơn (vd: Đơn hàng số 101 mua sách A (3 quyển), sách B (1 quyển)). Ghi lại chi tiết các món đó để gửi cho bộ phận đóng gói.

---

## PHẦN 2: CHI TIẾT CẤU TRÚC THƯ MỤC & CÁC FILE QUAN TRỌNG

Hệ thống được chia làm 2 phần chính: **Backend** (Máy chủ - viết bằng Python/Flask) và **Frontend** (Giao diện - viết bằng JavaScript/ReactJS).

### ⚙️ 1. CẤU TRÚC BACKEND (`/backendebook`)
Sử dụng ngôn ngữ **Python** (Framework Flask). Đây là nơi chứa logic và cơ sở dữ liệu.

- **`ebook.db`** *(Nằm ở gốc dự án)*: File cơ sở dữ liệu vật lý duy nhất. Lưu trữ toàn bộ dữ liệu thật của dự án. **Tuyệt đối không được xóa**.
- **`run.py`**: Công tắc khởi động toàn bộ hệ thống máy chủ Backend.
- **`requirements.txt`**: Danh sách các thư viện Python cần cài đặt.
- **`migrations/`**: Thư mục chứa các file đuôi `.sql` (như `schema.sql`, `seed.sql`). Giống như một "bản vẽ nháp" dùng để khởi tạo cấu trúc các bảng rỗng và tạo vài dòng dữ liệu mẫu ban đầu cho CSDL rỗng. Nó không tham gia vào luồng chạy thực tế.
- **Thư mục `app/` (TRÁI TIM CỦA BACKEND)**: Chứa toàn bộ mã nguồn xử lý lõi.
  - **`app/routes.py`**: File lớn nhất và quan trọng nhất. Chứa toàn bộ các cổng giao tiếp (API) để xử lý logic: Đăng ký, Đăng nhập, Mua hàng, Giỏ hàng, Thanh toán ZaloPay...
  - **`app/models.py`**: Định nghĩa cấu trúc của 6 bảng CSDL phía trên vào code Python (Database Schema) để làm việc với `ebook.db`.
  - **`app/__init__.py`**: File cài đặt gốc, kết nối cơ sở dữ liệu và cấu hình gửi Mail.

### 🖥️ 2. CẤU TRÚC FRONTEND (`/frontendebook`)
Sử dụng ngôn ngữ **JavaScript** (Thư viện ReactJS, cú pháp JSX). Đây là giao diện hiển thị cho người dùng.

- **`package.json`**: Danh sách các thư viện NPM cần cài đặt (như React, TailwindCSS, Axios).
- **Thư mục `src/` (TOÀN BỘ GIAO DIỆN WEB HIỂN THỊ)**:
  - **`Api/`**: Chứa các file kết nối (vd: `apiManageCart.jsx`). Nơi chứa các hàm dùng để "gọi điện" sang Backend lấy dữ liệu.
  - **`Pages/`**: Chứa giao diện các trang hoàn chỉnh. Chia làm 2 khu vực: `User/` (Trang chủ, Mua sắm, Giỏ hàng) và `Admin/` (Các trang thống kê, quản lý cho quản trị viên).
  - **`Components/`**: Chứa những khối giao diện nhỏ được tái sử dụng nhiều lần (Ví dụ: Thanh Menu Header, Card hiển thị bìa sách, Sidebar).
  - **`Auth/`**: Chuyên chứa các trang liên quan đến bảo vệ tài khoản (Đăng nhập, Đăng ký).
  - **`Routers/`**: Quản lý đường dẫn URL (như `/dang-nhap`, `/gio-hang`). Quyết định hiển thị `Pages` nào ra màn hình dựa vào link người dùng gõ.
  - **`Redux/`**: Bộ lưu trữ trạng thái (State). Giúp giao diện cập nhật ngay lập tức (Real-time), ví dụ: nảy số giỏ hàng trên thanh Menu khi vừa thêm sách.
  - **`Asset/`**: Chứa các hình ảnh tĩnh, logo, icon tải lên sẵn trong máy.
  - **`Action/`**: Nơi chứa một số hàm tính toán phụ trợ chung.

---

### 💡 MỐI LIÊN KẾT KHI HỆ THỐNG HOẠT ĐỘNG
Khi người dùng tương tác trên Web (vd: bấm Đăng ký):
1. **Frontend (`src/Pages` hoặc `src/Auth`)** ghi nhận thông tin người dùng nhập.
2. Giao diện gọi hàm trong **`src/Api/`** để gửi dữ liệu đi.
3. Hàm Api bắn yêu cầu sang **Backend (`app/routes.py`)**.
4. **Backend (`app/routes.py`)** tiếp nhận, kiểm tra tính hợp lệ, rồi gọi tới **`app/models.py`** để lưu dữ liệu thẳng vào **`ebook.db`**.
5. Backend trả kết quả ngược lại cho Frontend hiển thị thông báo thành công!

# 📚 Ebook Store - Ứng Dụng E-commerce Ebook

Chào mừng đến với dự án Hệ thống cửa hàng bán và quản lý Sách trực tuyến (Ebook E-commerce). Đây là một ứng dụng Fullstack bao gồm giao diện người dùng (Front-end) được xây dựng bằng ReactJS và hệ thống xử lý (Back-end) phát triển bằng Python (Flask).

---

## 🛠 Các công nghệ sử dụng

### 🖥 Frontend (`/frontendebook`)
- **Ngôn ngữ**: **JavaScript (ES6+)**.
- **ReactJS**: Thư viện xây dựng giao diện UI cốt lõi.
- **Redux Toolkit & React-Redux**: Quản lý trạng thái (State Management).
- **React Router DOM**: Quản lý linh hoạt nhiều luồng các trang.
- **Styling UI/UX**: Sử dụng kết hợp **Tailwind CSS**, **SCSS**, **Styled-components** và thư viện **Ant Design (AntD)** để tạo ra một giao diện bắt mắt, chuyên nghiệp.
- **Thư viện tương tác**: 
  - `axios` cho giao tiếp API bất đồng bộ.
  - `chart.js` & `react-chartjs-2` dành cho biểu đồ thống kê admin.
  - Các thư viện UI bổ sung giúp giao diện sống động: `react-slick`, `react-multi-carousel`, `react-toastify`, `react-icons`.

### ⚙️ Backend (`/backendebook`)
- **Ngôn ngữ**: **Python (v3.9+)**.
- **Flask**: Web framework nhẹ nhàng và mạnh mẽ để xây dựng RESTful API.
- **SQLite & SQLAlchemy**: Hệ quản trị cơ sở dữ liệu gọn nhẹ, tích hợp ORM giúp truy vấn và quản lý Database an toàn.
- **Thanh toán trực tuyến**: Tích hợp cổng thanh toán nội địa **ZaloPay**.
- **Tiện ích hệ thống**:
  - `Flask-Mail`: Hỗ trợ gửi thông báo và email hóa đơn.
  - `python-dotenv`: Quản lý các biến môi trường bảo mật.
  - `Waitress`: WSGI server độc lập để phục vụ dự án một cách an toàn.

---

## 🚀 Hướng dẫn cài đặt và chạy dự án

### Yêu cầu nền tảng (Prerequisites)
Bạn cần cài đặt các công cụ sau trước khi chạy:
- [Node.js](https://nodejs.org/) (Phiên bản v16 trở lên để chạy Frontend)
- [Python](https://www.python.org/) (Phiên bản 3.9 trở lên để chạy Backend)
- Database: Mặc định sử dụng SQLite cục bộ, không cần cài đặt thêm phần mềm máy chủ.

---

### Bước 1: Setup Backend
Khởi động hệ thống API đầu tiên để thiết lập kết nối dữ liệu. Bạn hãy mở **1 cửa sổ Terminal mới** và chạy lần lượt:

```bash
# Di chuyển vào thư mục backend
cd backendebook

# 1. Tạo môi trường ảo (Virtual Environment)
python -m venv venv

# 2. Kích hoạt môi trường ảo
# Dành cho Windows:
venv\Scripts\activate
# Dành cho MacOS/Linux:
# source venv/bin/activate

# 3. Cài đặt các gói thư viện phụ thuộc (ĐỪNG QUÊN chữ -r requirements.txt)
pip install -r requirements.txt

# 4. Khởi chạy server API
python run.py
```
> 👉 Server API (đã thiết lập Waitress) sẽ lắng nghe và phản hồi trên `http://localhost:5000` hoặc host được thiết lập. Lưu ý hãy chắc chắn bạn thấy chữ `(venv)` ở đầu dòng lệnh trước khi chạy lệnh pip.

---

### Bước 2: Setup Frontend
Mở thêm **1 cửa sổ Terminal thứ 2** và thực hiện chạy giao diện Web:

```bash
# Cố định trong môi trường gốc, di chuyển đến frontend
cd frontendebook

# 1. Cài đặt các gói npm package cần thiết 
# (Sử dụng --legacy-peer-deps hỗ trợ xử lí đối với React v18)
npm install --legacy-peer-deps

# 2. Khởi chạy ứng dụng React
npm run start
```
> 👉 Sau khi lệnh chạy thành công, trình duyệt sẽ tự động mở trang web tại `http://localhost:3000`.

---

## 🔐 Tài khoản thử nghiệm (Test Accounts)

Dự án đã được cung cấp sẵn một số tài khoản mẫu để bạn có thể trải nghiệm ngay các tính năng:

*   **Tài khoản Quản trị viên (Admin):**
    *   Email: `admin@gmail.com`
    *   Mật khẩu: `123456789`
*   **Tài khoản Khách hàng cá nhân:**
    *   Email: `duca0559@gmail.com`
    *   Mật khẩu: `123456789`

---

## 🏗 Kiến trúc thư mục dự án (Tree)
```
/Ebook/
│
├── /backendebook/           # Máy chủ Flask Backend
│   ├── /app/                # API Routes, Models, Logic
│   ├── /migrations/         # Chứa câu lệnh khởi tạo và dữ liệu Seed SQL
│   ├── .env                 # (cần thiết lập) File biến môi trường, khóa Database và API
│   ├── requirements.txt     # Danh sách thư viện Python
│   └── run.py               # Tệp tin chính khởi động Server
│
└── /frontendebook/          # Ứng dụng Giao diện React
    ├── /public/             # Tài nguyên tĩnh
    ├── /src/                # Mã nguồn chính (Components, Styles, Pages, Redux store)
    └── package.json         # Danh sách cấu hình thư viện Node.js
```

---

## 📂 Các File & API Quan trọng

### 1. Tệp tin cốt lõi
* **Backend:**
  * `backendebook/run.py`: Điểm bắt đầu (entry point) khởi chạy server Flask.
  * `backendebook/app/routes.py`: Nơi định nghĩa toàn bộ RESTful API của hệ thống.
  * `backendebook/app/models.py`: Khai báo cấu trúc CSDL (Sách, Người dùng, Đơn hàng...).
  * `ebook.db`: Tệp cơ sở dữ liệu SQLite duy nhất lưu trữ toàn bộ dữ liệu.
* **Frontend:**
  * `frontendebook/src/Routers/renderRouter.jsx`: Định tuyến URL, phân quyền trang User và Admin.
  * `frontendebook/src/Api/`: Thư mục chứa các hàm gọi API bằng Axios (ZaloPay, quản lý Sách, User...).
  * `frontendebook/src/Redux/`: Quản lý trạng thái (state) toàn cục như thông tin user đang đăng nhập, giỏ hàng.

### 2. Các API chính (`routes.py`)
* **Thanh toán (ZaloPay):** `POST /create_payment` (Tạo yêu cầu), `POST /callback` (Webhook nhận kết quả thanh toán).
* **Quản lý Sách:** `GET /books` (Lấy danh sách), `POST /books`, `PUT /books/<id>`.
* **Mua sắm:** `POST /cartitems` (Thêm vào giỏ), `POST /orders` (Tạo đơn hàng).
* **Thống kê (Admin):** `GET /dashboard` (Lấy số liệu tổng quan).

---

## 👨‍💻 Thông tin bản quyền
- **Chủ sở hữu & Kỹ sư phát triển**: Duc Anh
- **Email hỗ trợ**: duca0559@gmail.com
- **Sản phẩm**: Dự án học thuật / Thương mại hóa sách điện tử Ebook E-Commerce.

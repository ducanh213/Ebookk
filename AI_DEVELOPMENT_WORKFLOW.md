# PHẦN 5: ỨNG DỤNG TRÍ TUỆ NHÂN TẠO TRONG PHÁT TRIỂN DỰ ÁN

**Mục đích:** Phần này mô phỏng lại toàn bộ quy trình xây dựng dự án Ebook Store từ con số không, hoàn toàn dựa vào sự hỗ trợ của Trí tuệ nhân tạo (AI).

---

## 5.1. Lên ý tưởng và Xác định phạm vi dự án
_Đây là bước chuẩn bị nền móng quan trọng nhất. Thay vì bắt tay vào code ngay, ta dùng AI để làm "Kiến trúc sư phần mềm"._

-   **Bối cảnh dự án:** Học sinh, sinh viên và phụ huynh thường gặp khó khăn trong việc tìm mua đúng loại sách giáo khoa, sách bài tập vào mỗi dịp đầu năm học. Do đó, ý tưởng là xây dựng một hệ thống Ebook Store trực tuyến để số hóa và tự động hóa quy trình bán sách.
-   **Xác định Phạm vi chức năng cốt lõi (Core Features):**
    -   **Đối với Khách hàng (User):** Cần một luồng mua sắm liền mạch từ lúc xem sách đến lúc thanh toán. Yêu cầu có:
        -   Đăng ký / Đăng nhập (Xác thực người dùng bảo mật).
        -   Tìm kiếm sách thông minh (theo môn học, theo lớp từ 1 đến 12).
        -   Quản lý Giỏ hàng (thêm, bớt, cập nhật số lượng).
        -   Đặt hàng và Thanh toán trực tuyến (Tích hợp các cổng thanh toán phổ biến như ZaloPay).
        -   Theo dõi trạng thái đơn hàng (Chờ xác nhận, Đang giao, Đã hoàn thành).
    -   **Đối với Quản trị viên (Admin):** Cần một Dashboard để quản trị toàn bộ website. Yêu cầu có:
        -   Quản lý danh sách Khách hàng.
        -   Quản lý Kho Sách (Thêm sách mới, cập nhật giá, hình ảnh, xóa sách).
        -   Quản lý Đơn hàng (Duyệt đơn, thay đổi trạng thái giao hàng).
        -   Thống kê doanh thu (Theo dõi biểu đồ bán hàng).
-   **Prompt (Câu lệnh cho AI):** "Tôi muốn xây dựng một website bán sách giáo khoa (Ebook Store) phục vụ học sinh sinh viên. Dựa trên các ý tưởng trên, hãy giúp tôi chốt lại tài liệu đặc tả yêu cầu (SRS) và phân rã các tính năng."

## 5.2. Phân tích và Lựa chọn Ngôn ngữ, Công nghệ (Tech Stack)
-   **Quá trình lựa chọn:** Trong quá trình thiết kế hệ thống, các công nghệ sau đã được chọn dựa trên tiêu chí: "Phát triển nhanh, dễ triển khai, dễ dàng di chuyển mã nguồn và phù hợp với dự án đồ án môn học":
-   **Backend (Hệ thống API cốt lõi): Python và Framework Flask**
    -   _Lý do:_ Python có cú pháp ngắn gọn, trực quan. Flask là một framework nhẹ, không có code rườm rà, giúp dự án tập trung hoàn toàn vào việc xây dựng API xử lý nghiệp vụ bán sách.
-   **Frontend (Giao diện người dùng): JavaScript và thư viện ReactJS**
    -   _Lý do:_ ReactJS cho phép xây dựng UI theo dạng Component (chia nhỏ trang web thành các phần độc lập), giúp dễ quản lý code. Quản lý trạng thái (giỏ hàng, user đăng nhập) bằng thư viện **Redux Toolkit**. Giao diện được xây dựng chủ yếu bằng thư viện **Ant Design (AntD)** và CSS Framework **TailwindCSS** mang lại độ thẩm mỹ cao.

## 5.3. Các phần mềm và Môi trường cần cài đặt
-   **Prompt:** "Để chạy dự án Python + React này, tôi cần cài đặt những phần mềm gì?"
-   **Môi trường bắt buộc:**
    -   **Python (v3.9+)**: Nền tảng chạy Backend.
    -   **Node.js (v16+) & npm**: Nền tảng chạy môi trường Frontend React.
    -   **Visual Studio Code (VS Code)**: Trình soạn thảo mã nguồn gọn nhẹ.
    -   **DB Browser for SQLite**: Phần mềm UI dùng để mở và thao tác trực tiếp với file database `ebook.db`.

## 5.4. Thiết kế Cơ sở dữ liệu (Database Schema)
-   **Lý do chọn SQLite:** Vì đây là dự án đồ án/bài tập lớn, tính di động là yếu tố tiên quyết. SQLite là lựa chọn hoàn hảo nhất vì nó lưu trữ toàn bộ dữ liệu trong một file duy nhất (`ebook.db`), **hoàn toàn không yêu cầu cấu hình hay cài đặt server cơ sở dữ liệu** (như MySQL hay SQL Server). Sinh viên có thể copy toàn bộ thư mục dự án mang lên máy trường hoặc gửi cho giáo viên chấm điểm mà vẫn chạy ngay lập tức.
-   **Thư viện tương tác (ORM):** Dự án sử dụng **Flask-SQLAlchemy**. Thư viện này giúp chuyển đổi (map) các bảng CSDL thành các Class trong Python. Qua đó, ta có thể thao tác với dữ liệu bằng các hàm Python thay vì viết câu lệnh SQL thuần, loại bỏ hoàn toàn rủi ro bảo mật SQL Injection.
-   **Prompt:** "Dựa trên phạm vi tính năng trên, hãy thiết kế cho tôi cấu trúc cơ sở dữ liệu quan hệ (ERD). Liệt kê các bảng, các trường và mối quan hệ giữa chúng bằng mã SQL cho SQLite."
-   **Kết quả thực tế từ dự án:** Dựa vào cấu trúc Models thực tế (`backendebook/app/models.py`), AI đã thiết kế thành công **6 bảng dữ liệu cốt lõi** như sau:
    1.  **`Users`**: Lưu trữ thông tin khách hàng và admin (Tên, Email, SĐT, Mật khẩu, Vai trò admin...).
    2.  **`Books`**: Lưu trữ danh mục sách giáo khoa (Tên sách, Tác giả, Giá, Số lượng tồn kho, Lớp học, Cấp học...).
    3.  **`Carts`**: Lưu trữ thông tin giỏ hàng tổng của từng User.
    4.  **`Cart_Items`**: Lưu chi tiết từng cuốn sách nằm trong giỏ hàng (Số lượng, Giá tại thời điểm thêm).
    5.  **`Orders`**: Lưu trữ hóa đơn đặt hàng (Người nhận, Địa chỉ, Trạng thái thanh toán ZaloPay, Tổng tiền...).
    6.  **`Order_Items`**: Chi tiết các cuốn sách được mua trong mỗi Đơn hàng (để đảm bảo tính toàn vẹn dữ liệu về giá khi sách đổi giá sau này).

## 5.5. Xây dựng từng Tính năng và Giao diện (Thực thi)
_Sau khi chốt xong kiến trúc ở các bước trên, chúng ta bắt đầu dùng AI để "code" từng phần nhỏ._

-   **Phát triển hệ thống Backend (Core Logic & API):**
    -   **Prompt:** "Viết mã Python sử dụng Flask-SQLAlchemy để định nghĩa các Models từ CSDL. Sau đó viết các RESTful API cho chức năng: Đăng nhập (JWT), Lấy danh sách sản phẩm, và Tạo đơn hàng."
    -   **Quá trình:** Dán code AI vào thư mục `/app` của backend. Tích hợp thêm các API nâng cao như Thanh toán (ZaloPay) và gửi Email xác nhận (Flask-Mail).
-   **Khởi tạo giao diện Frontend:**
    -   **Prompt:** "Cho tôi các lệnh Terminal để khởi tạo dự án React, cài đặt React Router, Redux, SCSS và Ant Design."
-   **Xây dựng Giao diện (UI) và Ghép nối API:**
    -   **Giao việc nhỏ cho AI:** Không yêu cầu AI viết cả web cùng lúc. Chia nhỏ:
        -   "Viết component `MainLayout.js` có Header, Footer và Sidebar cho Admin."
        -   "Viết trang Giỏ Hàng (`Cart.js`), hiển thị bảng sản phẩm và có nút Đặt hàng gọi tới API `POST /orders`."
    -   **Quá trình:** AI sinh code ReactJS, ta copy vào dự án và kiểm tra hiển thị.

## 5.6. Debugging (Sửa lỗi) và Hoàn thiện UX/UI
_Làm việc với AI thì chắc chắn sẽ phát sinh lỗi khi ghép code. Đây là lúc dùng AI làm "Trợ lý sửa lỗi"._

-   **Lỗi Giao diện:** "Giao diện giỏ hàng bị màu đen không đồng bộ với hệ thống, hãy viết lại CSS cho bảng (Table) bằng màu sáng chuẩn Ant Design."
-   **Lỗi Logic/API:** Copy toàn bộ Terminal Log lỗi của Flask dán vào AI và hỏi: "Lỗi 500 này là gì và sửa ở file nào?" AI sẽ chỉ ra chính xác dòng code sai.

## 5.7. Tối ưu hóa và Kiểm thử (Testing & Refactoring)
_Sử dụng AI để tinh chỉnh mã nguồn và đảm bảo ứng dụng chạy mượt mà trên môi trường cục bộ (Localhost) để chuẩn bị cho buổi bảo vệ đồ án._

-   **Kiểm thử từng chức năng (Testing & Bug Fixing):** Trực tiếp chạy thử ứng dụng và kiểm tra từng luồng tính năng để rà soát lỗi. Khi phát hiện lỗi (bug), tiến hành copy thông báo lỗi hoặc mô tả hiện tượng cho AI để tìm hướng giải quyết. Cụ thể:
    -   _Chức năng Giỏ hàng & Đặt hàng:_ Chạy thử luồng thêm sách vào giỏ và ấn "Thanh toán". Dùng AI để fix triệt để lỗi logic (như lỗi chỉ gửi mail mà không lưu dữ liệu vào bảng `Orders` và `Order_Items` trong CSDL).
    -   _Giao diện Admin:_ Kiểm tra luồng duyệt đơn hàng, quản lý kho sách. Yêu cầu AI hỗ trợ chỉnh sửa các lỗi CSS (như lệch màu nền, chữ khó đọc) để đồng bộ với theme sáng của toàn hệ thống.
-   **Tối ưu hóa và Sắp xếp File (Refactoring & Code Organization):** Yêu cầu AI tư vấn cách sắp xếp lại cấu trúc thư mục dự án sao cho khoa học và dễ bảo trì:
    -   _Frontend:_ Phân tách rõ ràng thư mục `/Pages` (chứa các trang lớn như Home, Cart) và `/Components` (chứa các thành phần nhỏ dùng lại như Header, Footer).
    -   _API Logic:_ Yêu cầu AI tách các hàm gọi dữ liệu sang thư mục riêng (ví dụ `apiManageOrder.js`) thay vì viết gộp chung vào file giao diện.
    -   _Prompt:_ "Tối ưu lại đoạn code React này, hãy tách các hàm gọi API ra file riêng để code dễ đọc và dễ trình bày cho giáo viên chấm điểm."

## 5.8. Tổng kết bài học khi dùng AI (Dành cho Báo cáo)
1.  **Thiết kế trước, Code sau:** Phải làm rất kỹ Khởi tạo, định hình kiến trúc, CSDL thì AI mới viết code chuẩn xác được.
2.  **Chia để trị (Divide & Conquer):** Không yêu cầu AI viết toàn bộ ứng dụng bằng 1 câu lệnh. Hãy yêu cầu viết từng component, từng API một.
3.  **Làm chủ Code:** Phải đọc hiểu những gì AI sinh ra. Cần kiểm tra chéo (Cross-check) khi AI bịa đặt (halucinate) các hàm không tồn tại.
4.  **Prompt Engineering:** Việc đưa ra bối cảnh (Context), input rõ ràng và kết quả kỳ vọng sẽ quyết định chất lượng code AI sinh ra.

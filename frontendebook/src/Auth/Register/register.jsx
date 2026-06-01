import React, { useState, useEffect } from "react";
import "./register.scss";
import { Link, useNavigate } from "react-router-dom";
import { createUser, fetchListUser} from "../../Api/apiManageUser";
import { sendMail } from "../../Api/apiSendMail";
import { ROUTER } from "../../Routers/router";
import { createCart } from "../../Api/apiManageCart";
import Notification from "../../Components/User/Notification/notification";

const RegisterPage = () => {
  const navigate = useNavigate();
  // State để lưu thông tin form
  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    user_password: "",
    user_date_of_birth: "",
    user_address: "",
    user_phone: "",
    user_gender: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false); // Trạng thái gửi form
  const [errors, setErrors] = useState({}); // Lưu lỗi từng mục
  const [success, setSuccess] = useState(null); // Lưu thông báo thành công
  const [users, setUsers] = useState([]); // Lưu danh sách user để kiểm tra trùng lặp

  // Fetch users on component mount
  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await fetchListUser();
        setUsers(data);
      } catch (err) {
        console.error("Failed to load users:", err);
      }
    };
    loadUsers();
  }, []);

  // Hàm kiểm tra email hợp lệ (phải là @gmail.com)
  const isValidEmail = (email) => /^[^\s@]+@gmail\.com$/.test(email);

  // Hàm kiểm tra số điện thoại hợp lệ (đúng 10 chữ số)
  const isValidPhone = (phone) => /^[0-9]{10}$/.test(phone);

  // Xử lý thay đổi input
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setErrors((prevErrors) => ({ ...prevErrors, [name]: "", general: "" }));
    setSuccess(null);
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const createCartForUser = async () => {
    try {
        const listUser = await fetchListUser();
        const user = listUser[listUser.length-1]
        await createCart({user_id:user.user_id});
    } catch (error) {
      alert(`Lỗi create giỏ hàng: ${error.message}`);
      console.error("Lỗi create giỏ hàng:", error);
    }
  };

  // Xử lý submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});
    setSuccess(null);

    // Kiểm tra đầu vào từng mục trước khi gửi
    const newErrors = {};
    if (!formData.user_name.trim()) newErrors.user_name = "Họ và tên không được để trống.";
    
    if (!formData.user_email) {
      newErrors.user_email = "Email không được để trống.";
    } else if (!isValidEmail(formData.user_email)) {
      newErrors.user_email = "Email không hợp lệ, phải có định dạng @gmail.com.";
    } else if (users.some(u => u.user_email === formData.user_email)) {
      newErrors.user_email = "Email này đã được đăng ký!";
    }

    if (!formData.user_phone) {
      newErrors.user_phone = "Số điện thoại không được để trống.";
    } else if (!isValidPhone(formData.user_phone)) {
      newErrors.user_phone = "Số điện thoại phải gồm đúng 10 chữ số.";
    } else if (users.some(u => u.user_phone === formData.user_phone)) {
      newErrors.user_phone = "Số điện thoại này đã được đăng ký!";
    }

    if (formData.user_password.length < 6) newErrors.user_password = "Mật khẩu phải có ít nhất 6 ký tự.";
    
    if (!formData.user_date_of_birth) {
      newErrors.user_date_of_birth = "Vui lòng chọn ngày sinh.";
    } else {
      const dob = new Date(formData.user_date_of_birth);
      const today = new Date();
      today.setHours(0, 0, 0, 0); // Reset time to start of day cho so sánh chính xác
      if (dob >= today) {
        newErrors.user_date_of_birth = "Ngày sinh phải nhỏ hơn ngày hiện tại.";
      }
    }

    if (!formData.user_address.trim()) newErrors.user_address = "Địa chỉ không được để trống.";
    if (!formData.user_gender) newErrors.user_gender = "Vui lòng chọn giới tính.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsSubmitting(false);
      return;
    }

    try {
      // POST request - Bỏ await ở sendMail để không bị treo nếu gửi mail quá lâu
      sendMail(formData.user_email).catch(console.error);
      
      await createUser(formData);
      setSuccess("Đăng ký thành công! \nThông báo đã được gửi đến email của bạn.");
      setFormData({
        user_name: "",
        user_email: "",
        user_password: "",
        user_date_of_birth: "",
        user_address: "",
        user_phone: "",
        user_gender: "",
      });
      createCartForUser();
      navigate(ROUTER.USER.LOGIN);
    } catch (err) {
      const errorMsg = err.message || "";
      if (errorMsg.includes("user_email")) {
        setErrors({ user_email: "Email này đã được đăng ký!" });
      } else if (errorMsg.includes("user_phone")) {
        setErrors({ user_phone: "Số điện thoại này đã được đăng ký!" });
      } else {
        setErrors({ general: "Đăng ký thất bại! Vui lòng kiểm tra lại thông tin." });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="body">
      <div className="register-container">
        <div className="register-image">
          <img
            src="https://i.pinimg.com/564x/2b/c5/1b/2bc51bedd7c40a78647655ebca148d56.jpg"
            alt="Books"
          />
        </div>
        <div className="register-form">
          <h2 className="register-title">
            <Link to="/">Ebook</Link>
          </h2>
          <h3>Đăng ký</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "15px" }}>
              <label>Họ và tên</label>
              <input
                type="text"
                name="user_name"
                value={formData.user_name}
                onChange={handleInputChange}
                placeholder="Nhập họ và tên"
                style={{ borderColor: errors.user_name ? "red" : "" }}
              />
              {errors.user_name && <span style={{ color: "red", fontSize: "12px", marginTop: "5px", display: "block" }}>{errors.user_name}</span>}
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label>Email</label>
              <input
                type="email"
                name="user_email"
                value={formData.user_email}
                onChange={handleInputChange}
                placeholder="Nhập email"
                style={{ borderColor: errors.user_email ? "red" : "" }}
              />
              {errors.user_email && <span style={{ color: "red", fontSize: "12px", marginTop: "5px", display: "block" }}>{errors.user_email}</span>}
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label>Số điện thoại</label>
              <input
                type="text"
                name="user_phone"
                value={formData.user_phone}
                onChange={handleInputChange}
                placeholder="Nhập số điện thoại"
                style={{ borderColor: errors.user_phone ? "red" : "" }}
              />
              {errors.user_phone && <span style={{ color: "red", fontSize: "12px", marginTop: "5px", display: "block" }}>{errors.user_phone}</span>}
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label>Mật khẩu</label>
              <input
                type="password"
                name="user_password"
                value={formData.user_password}
                onChange={handleInputChange}
                placeholder="Nhập mật khẩu"
                style={{ borderColor: errors.user_password ? "red" : "" }}
              />
              {errors.user_password && <span style={{ color: "red", fontSize: "12px", marginTop: "5px", display: "block" }}>{errors.user_password}</span>}
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label>Ngày sinh *</label>
              <input
                type="date"
                name="user_date_of_birth"
                value={formData.user_date_of_birth}
                onChange={handleInputChange}
                style={{ borderColor: errors.user_date_of_birth ? "red" : "" }}
              />
              {errors.user_date_of_birth && <span style={{ color: "red", fontSize: "12px", marginTop: "5px", display: "block" }}>{errors.user_date_of_birth}</span>}
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label>Địa chỉ</label>
              <input
                type="text"
                name="user_address"
                value={formData.user_address}
                onChange={handleInputChange}
                placeholder="Nhập địa chỉ"
                style={{ borderColor: errors.user_address ? "red" : "" }}
              />
              {errors.user_address && <span style={{ color: "red", fontSize: "12px", marginTop: "5px", display: "block" }}>{errors.user_address}</span>}
            </div>

            <div className="gender-options" style={{ marginBottom: "15px" }}>
              <label>Giới tính: </label>
              <label>
                <input
                  type="radio"
                  name="user_gender"
                  value="Nam"
                  checked={formData.user_gender === "Nam"}
                  onChange={handleInputChange}
                />{" "}
                Nam
              </label>
              <label>
                <input
                  type="radio"
                  name="user_gender"
                  value="Nữ"
                  checked={formData.user_gender === "Nữ"}
                  onChange={handleInputChange}
                />{" "}
                Nữ
              </label>
              {errors.user_gender && <span style={{ color: "red", fontSize: "12px", marginTop: "5px", display: "block" }}>{errors.user_gender}</span>}
            </div>

            <button type="submit" className="register-button" disabled={isSubmitting}>
              {isSubmitting ? "Đang gửi..." : "Đăng ký"}
            </button>
          </form>
          {errors.general && <p className="error-message">{Notification(errors.general)}</p>}
          {success && <p className="success-message">{Notification(success)}</p>}

          <p className="login-link">
            Bạn đã có tài khoản? <Link to="/dang-nhap">Đăng nhập</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

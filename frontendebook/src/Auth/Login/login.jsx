import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ROUTER } from "../../Routers/router";
import './login.scss'
import { fetchListUser } from "../../Api/apiManageUser";
import Notification from "../../Components/User/Notification/notification";


const LoginPage = () => {
  const [users, setUsers] = useState([]); // Danh sách user từ API
  const [error, setError] = useState(null); // Lỗi API
  const [errors, setErrors] = useState({}); // Lỗi đăng nhập từng trường
  const [formData, setFormData] = useState({ user_email: "", user_password: "" }); // Dữ liệu form
  const navigate = useNavigate();

  // Lấy danh sách người dùng từ API
  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await fetchListUser();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadUsers();
  }, []);

  // Xử lý thay đổi dữ liệu trong form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setErrors((prevErrors) => ({ ...prevErrors, [name]: "" }));
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Xử lý khi submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.user_email) {
      newErrors.user_email = "Vui lòng nhập email.";
    } else if (!/^[^\s@]+@gmail\.com$/.test(formData.user_email)) {
      newErrors.user_email = "Email phải có định dạng @gmail.com.";
    }

    if (!formData.user_password) {
      newErrors.user_password = "Vui lòng nhập mật khẩu.";
    } else if (formData.user_password.length < 6) {
      newErrors.user_password = "Mật khẩu phải có ít nhất 6 ký tự.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Kiểm tra thông tin đăng nhập
    const user = users.find((u) => u.user_email === formData.user_email);
    
    if (!user) {
      setErrors({ user_email: "Email chưa được đăng ký." });
      return;
    }

    if (user.user_password !== formData.user_password) {
      setErrors({ user_password: "Mật khẩu không đúng." });
      return;
    }

    // Đăng nhập thành công
    localStorage.setItem("user", JSON.stringify(user)); // Lưu thông tin user vào localStorage
    user.user_is_admin ? navigate(ROUTER.ADMIN.HOME) : navigate(ROUTER.USER.HOME);
    Notification("Welcome to EBook !");
  };
  
  return (
    <div className="bodylogin">
      <div className="login-container">
        <div className="login-image">
          <img
            src="https://i.pinimg.com/564x/ad/27/17/ad27177ac341711d46a19fe60db109d1.jpg"
            alt="Books"
          />
        </div>
        <div className="login-form">
          <h2 className="login-title">
            <Link to="/">Ebook</Link>
          </h2>
          <h3>Đăng nhập</h3>
          <form onSubmit={handleSubmit}>
            <label htmlFor="user_email">Email *</label>
            <input
              type="text"
              id="user_email"
              name="user_email"
              placeholder="Nhập email tài khoản"
              value={formData.user_email}
              onChange={handleInputChange}
              style={{ borderColor: errors.user_email ? "red" : "" }}
            />
            {errors.user_email && <span style={{ color: "red", fontSize: "12px", marginTop: "5px", display: "block", marginBottom: "10px" }}>{errors.user_email}</span>}

            <label htmlFor="user_password">Mật khẩu *</label>
            <input
              type="password"
              id="user_password"
              name="user_password"
              placeholder="Nhập mật khẩu"
              value={formData.user_password}
              onChange={handleInputChange}
              style={{ borderColor: errors.user_password ? "red" : "" }}
            />
            {errors.user_password && <span style={{ color: "red", fontSize: "12px", marginTop: "5px", display: "block", marginBottom: "10px" }}>{errors.user_password}</span>}

            <div className="login-options">
              <a href="#forgot-password" className="forgot-password">
                Quên mật khẩu?
              </a>
            </div>
            {error && <p className="error-message">Lỗi: {error}</p>}
            <button type="submit" className="login-button">
              Đăng nhập
            </button>
          </form>

          <div className="social-login">
            <p>Hoặc đăng nhập bằng:</p>
            <button className="google-button">Sign in with Google</button>
            <button className="facebook-button">Continue with Facebook</button>
          </div>

          <p className="register-link">
            Chưa có tài khoản? <Link to="/dang-ky">Đăng ký</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

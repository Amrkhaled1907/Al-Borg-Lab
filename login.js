import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom"; // ✅ استدعاء useNavigate
import { FaUser, FaLock, FaBars, FaTimes, FaFacebookF, FaInstagram } from "react-icons/fa";
import { GoogleLogin } from "@react-oauth/google"; // ✅ تسجيل الدخول بجوجل
import { jwtDecode } from "jwt-decode"; // ✅ لفك بيانات التوكن
import "./login.css";

export default function Login() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate(); // ✅ لإنشاء وظيفة التنقل
  const [user, setUser] = useState(null); // ✅ لتخزين بيانات المستخدم

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="home-page-login">
      {/* ✅ الهيدر */}
      <motion.header
        className="header-login"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9 }}
      >
        {/* اللوجو */}
        <motion.div
          className="logo login-logo"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <img
            src="https://alborglab.com/wp-content/uploads/2023/02/alborg-labs-logo.svg"
            alt="Alborg Logo"
          />
        </motion.div>

        {/* زر القائمة */}
        <button className="menu-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* روابط النافبار */}
        <motion.nav
          className={`nav-links-login ${isMenuOpen ? "active" : ""}`}
        >
          <Link to="/Home">Home</Link>
          <Link to="/Aboutalborg">About Al Borg</Link>
          <div className="dropdown">
            <span className="dropbtn">Services ▾</span>
            <div className="dropdown-content">
              <Link to="/branches">Branches</Link>
              <Link to="/tests">Tests & packages</Link>
            </div>
          </div>
        </motion.nav>

        {/* رقم الخط الساخن + زرار */}
        <motion.div
          className="header-buttons-login"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          <Link to="/login" className="login-btn">
            Login
          </Link>
          <h2>19911</h2>
        </motion.div>
      </motion.header>

      {/* ✅ الصفحة نفسها */}
      <div className="login-page">
        <motion.div
          className="login-container"
          initial={{ y: -150, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h2>Login</h2>

          <form>
            {/* Email */}
            <div className="input-group">
              <FaUser className="input-icon" />
              <input type="text" placeholder="Email" />
            </div>

            {/* Password */}
            <div className="input-group">
              <FaLock className="input-icon" />
              <input type="password" placeholder="Password" />
            </div>

            <div className="extra-links">
              <a href="#">Forget Password?</a>
              <Link to="/Signup">Create New Account?</Link>
            </div>

            <button type="submit" className="login-btn">
              Login
            </button>

            <div className="or-divider">Or</div>

            {/* ✅ زرار تسجيل الدخول بجوجل */}
            <GoogleLogin
              onSuccess={(credentialResponse) => {
                const userInfo = jwtDecode(credentialResponse.credential); // فك بيانات المستخدم
                console.log("User Info:", userInfo);
                setUser(userInfo); // خزّن بياناته
                alert(`مرحبا ${userInfo.name}`);
                navigate("/Home");
              }}
              onError={() => {
                console.log("Login Failed");
              }}
            />

            {/* ✅ عرض بيانات المستخدم بعد تسجيل الدخول */}
            {user && (
              <div style={{ marginTop: "20px" }}>
                <h3>Welcome {user.name}</h3>
                <img
                  src={user.picture}
                  alt="profile"
                  style={{ borderRadius: "50px", marginTop: "10px" }}
                />
              </div>
            )}
          </form>
        </motion.div>
      </div>

      {/* ✅ الفوتر */}
      <motion.footer
        className="footer-banner"
        initial={{ y: 150, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        viewport={{ once: true }}
      >
        <motion.nav
          className="footer-links"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <Link to="/about">About Al Borg</Link>
          <Link to="/branches">Branches</Link>
          <Link to="/Al Borg Labs Quality Policy">
            Al Borg Labs Quality Policy
          </Link>
          <Link to="/Data Privacy">Data Privacy</Link>
        </motion.nav>

        <h2 className="footer-number">19911</h2>

        <div className="social-icons">
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            <FaFacebookF />
          </a>
          <div className="social-icons-insta">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}

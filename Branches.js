import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";
import "./Branches.css";

export default function Branches() {
  const branches = [
    { name: "B-Zahraa Maadi", address: "زهراء المعادي - Hub 50 عماره رقم 1 عماره بنك مصر امام", phone: "19911" },
    { name: "B-Alf Maskan", address: "شارع جسر السويس امام موقف الالف مسكن الدور الثاني 64", phone: "19911" },
    { name: "B-Ain Shams", address: "عين شمس - 44 شارع عين شمس أمام صيدلية العزبي", phone: "19911" },
    { name: "B-Al Khanka", address: "الخانكة - شارع 15 مايو برج الأطباء بجوار بنك CIB", phone: "19911" },
    { name: "B-Al Saf", address: "الصف - شارع الجيش امام مستشفى الصف المركزي", phone: "19911" },
    { name: "B-Al-Haram", address: "الهرم - 100 شارع الهرم بجوار كنتاكي", phone: "19911" },
    { name: "B-Dar El-Salam", address: "45 ش احمد زكى جانب الملف فوق كازيون", phone: "19911" },
    { name: "B-Maadi 3 (Carrefour)", address: " 15 أبراج بدر اعلا نفق كارفور الدائري بجوار سيراميك كليوباترا",phone: "19911" },
    { name: "B-Maadi 2 (Al-Jazayir Square)", address: "143 ميدان الجزائر",phone: "19911" },
    { name: "B-Maadi 1 (Al-Horria Square)", address: "1 ش 153 ميدان الحرية المعادى", phone: "19911" },
    { name: "B-Maadi 4 (Street 9)", address: "100 شارع 9 - فوق البنك الاهلى وحجازى للملابس", phone: "19911" },
    { name: "B - Eyadty Clinic", address: "23 / شارع زهراء المعادي الرئيسي - الشطر السادس", phone: "19911" },
    { name: "B-Al Kasr Alainy", address: "35ش القصر العينى امام معهد السكر", phone: "19911" },
    { name: "B-Manial", address: "9 ش سعيد ذو الفقار - ميدان الباشا",phone: "19911" },
    { name: "B-Al Zoheiry Hospital.", address: "33 الاخشيد, El Roda، قسم مصر القديمة",phone: "19911" },
    { name: "B-Nobar (Down Town)", address: "49 ش نوبار باب اللوق بجوار وزاره الداخليه", phone: "19911" },
    { name: "B-Egyptian Center for Vascular Surgery", address: "شارع سوريا المهندسين الدور الرابع", phone: "19911" },
    { name: "B- Kebaa Specialized Hospital", address: "?? شارع الخليل ابراهيم -جسر السويس", phone: "19911" },
    { name: "AL Safwa Hospital--Manial.", address: "18 شارع محمد خيري - المنيل", phone: "19911" },
    { name: "B-Merghany", address: "67 ش الميرغنى بجوار القرش للسيارات الدور التانى",phone: "19911" },
    { name: "B-Sheraton", address: "1 شارع مصطفى رفعت متفرع من سيد زكريا امام مسجد الصديق وسنترال شيراتون الدور التانى",phone: "19911" },
    { name: "B-Roxy", address: "4 شارع المروة متفرع من الاثرى بن نافع خلف السينما الحمراء الدور التالت", phone: "19911" },
    { name: "B-El Nozha El Gadida", address: "17 شارع طه حسين امام معهد تدريب القوات المسلحه الدور التانى", phone: "19911" },
    { name: "B-Almaza", address: "سكاى جيت مول سوق قاعده الماظه الجوية بجوار مستشفى مصر للطيران الدور الاول", phone: "19911" },
  ];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
    
      const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
      };

  return (
    <>
      {/* ✅ الهيدر */}
      <motion.header
        className="header-about"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9 }}
      >
        <motion.div
          className="logo about-logo"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <img
            src="https://alborglab.com/wp-content/uploads/2023/02/alborg-labs-logo.svg"
            alt="Alborg Logo"
          />
        </motion.div>

        {/* زر القائمة (أيقونة الثلاث شرط) */}
                        <button className="menu-toggle" onClick={toggleMenu}>
                          {isMenuOpen ? <FaTimes /> : <FaBars />}
                        </button>

        <motion.nav
          className={`nav-links-login ${isMenuOpen ? "active" : ""}`}
        >
          <Link to="/Home">Home</Link>
          <Link to="/Aboutalborg">About Al Borg</Link>

          <div className="dropdown">
            <span className="dropbtn">Services ▾</span>
            <div className="dropdown-content">
              <Link to="/branches">Branches</Link>
              <Link to="/tests">Tests & Packages</Link>
            </div>
          </div>
        </motion.nav>

        <motion.div
          className="header-buttons-about"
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

      {/* Main content container for the Branches page */}
      <div className="branches-page">
        <h1 className="branches-title">Select the nearest branch to your current location</h1>
        <div className="branches-container">
          <div className="branches-list">
            {branches.map((branch, index) => (
              <motion.div
                className="branch-card"
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true,  }}
              >
                <h2>{branch.name}</h2>
                <p>{branch.address}</p>
                <p>{branch.phone}</p>
                <a href="#">Get Directions</a>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      {/* End of Main content */}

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
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Link to="/about">About Al Borg</Link>
          <Link to="/branches">Branches</Link>
          <Link to="/Al Borg Labs Quality Policy">Al Borg Labs Quality Policy</Link>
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
    </>
  );
}
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";
import "./TestsPackages.css";

export default function TestsPackages() {
  const tests = [
    { name: "CPK - Total", price: "300 EGP", desc: "cardiac enzyme, requested when feeling chest pain" },
    { name: "Amylase", price: "395 EGP", desc: "pancreatic enzyme, requested in cases of pancreatitis and acute abdominal pain" },
    { name: "Lipase", price: "445 EGP", desc: "pancreatic enzyme, requested in cases of pancreatitis and acute abdominal pain" },
    { name: "Fasting Blood Glucose", price: "150 EGP", desc: "requested in cases of routine check up, diagnosis and follow up of diabetes" },
    { name: "Blood Urea", price: "160 EGP", desc: "one of the kidney function tests" },
    { name: "Alk.phosphatase", price: "200 EGP", desc: "one of the liver function tests. Normally elevated in childhood and adolescence" },
    { name: "Bilirubin ( T&D )", price: "310 EGP", desc: "cardiac enzyme, requested when feeling chest pain" },
    { name: "BUN", price: "160 EGP", desc: "one of the liver function tests." },
    { name: "Calcium", price: "235 EGP", desc: "part of routine check up specially in children or adults above 50 yrs." },
    { name: "Chloride", price: "235 EGP", desc: "one of the most important electrolytes, it is part of kidney function tests" },
    { name: "Creatinine, serum", price: "150 EGP", desc: "one of the kidney function tests" },
    { name: "Gamma GT", price: "220 EGP", desc: "cardiac enzyme, requested when feeling chest pain" },
    { name: "HDL-C", price: "170 EGP", desc: "part of the lipid profile, protective against heart diseases" },
    { name: "Phosphorous", price: "225 EGP", desc: "requested with vitamin D, part of routine check up" },
    { name: "K+", price: "235 EGP", desc: "part of kidney function test, requested for hypertension and heart patients" },
    { name: "SGOT (AST)", price: "150 EGP", desc: "one of the liver function tests" },
    { name: "SGPT (ALT)", price: "150 EGP", desc: "one of the liver function tests" },
    { name: "Na", price: "235 EGP", desc: "one of the most important electrolytes, also for kidney function" },
    { name: "Triglyceride", price: "210 EGP", desc: "part of the lipid profile, requested in routine check up" },
    { name: "ASOT", price: "395 EGP", desc: "diagnosis of streptococcus in cases of tonsilitis" },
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

      {/* ✅ صفحة التحاليل */}
      <div className="tests-page">
        <motion.h1
          className="tests-title"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
        >
          Tests List
        </motion.h1>

        <div className="tests-grid">
          {tests.map((test, index) => (
            <motion.div
              className="test-card-tests"
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3,  }}
              whileHover={{ scale: 1.05 }}
            >
              <h2>{test.name}</h2>
              <p className="price">{test.price}</p>
              <p>{test.desc}</p>
              <button className="reserve-btn">Reservation</button>
            </motion.div>
          ))}
        </div>

        {/* ✅ جزء الابلكيشن */}
        <motion.div
          className="app-section"
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="app-content">
            <h3>
              <em>Presenting the all new Al Borg App!</em>
            </h3>
            <p>
              The App features different options that let you book home visits,
              search for a specific test, locate nearest labs, access smart reports
              and much more.
            </p>
            <div className="app-buttons">
              <img src="/appstore.png" alt="App Store" />
              <img src="/googleplay.png" alt="Google Play" />
            </div>
          </div>

          <motion.div
            className="app-image"
            initial={{ x: 80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.09 }}
          >
            <img src="/mobile.png" alt="Al Borg App" />
          </motion.div>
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

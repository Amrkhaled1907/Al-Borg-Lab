import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";
import "./Aboutalborg.css";

export default function Aboutalborg() {
  const sections = [
    {
      img: "About Us.png",
      title: "About Us",
      text: "AlBorg is a diagnostic medical laboratory established for over 30 years to serve the Egyptian market.  We are staffed with dedicated, highly trained medical professionals including over 140 doctors who utilize best-in-class FDA-certified automated equipment and reagents to offer patients most accurate results, with the highest level of accuracy and the best patient experience.",
    },
    {
      img: "Our Vision.png",
      title: "Our Vision",
      text: "To maintain the highest international standards of laboratory services and health awareness in the region to better serve our patients, clients, and the industry as a whole.",
    },
    {
      img: "Our Mision.png",
      title: "Our Mission",
      text: "To Provide Reliable, Timely And Cost Effective Laboratory Services To Our Patients, Physicians And Health Care Providers Through The Largest Network Of Branches In The Middle East."
    },
    {
  img: "Our Commitment.png",
  title: "Our Commitment",
  text: `Since late 1990s, Al Borg pioneered the adoption of Total Quality Management measures in the regional laboratory industry. Since then, we introduced a number of quality assurance metrics to guarantee the highest degree of accuracy in our examination procedures.

Bar Coding System:

Our reliance on technology has grown to complement the solid skills of our personnel. To ensure sample integrity, we apply a strict Bar Coding System to minimize human error. Once your sample has been drawn by any of our experienced phlebotomists, a bar code with your name and serial number is attached to the tube containing your sample. By the use of Laser technology, the analyzer will scan the bar code slip attached to the patient’s sample, compare it with the central computer for test verification and then proceed through the analysis, no human intervention is required throughout these stages. Al Borg’s bidirectional bar coding system then leaves no room for human error when placing patient samples in equipment or clerical errors when printing patient results.

Fully Automated Sample Processing:

All our laboratories utilize the latest FDA and/or CE-certified equipment, controls, and reagents, guaranteeing the ultimate accuracy in sample processing. A program for calibration of measuring systems and verification of trueness of results as well as the design of the internal quality control program that verifies the attainment of the intended quality of results provides our staff members with clear and easily understood information on which to base medical and scientific decisions.`
},
  ]
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
    const toggleMenu = () => {
      setIsMenuOpen(!isMenuOpen);
    };


  return (
    <div className="home-page-about">
      {/* ✅ الهيدر */}
      <motion.header
        className="header-about"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9 }}
      >
        {/* اللوجو بتاع الهيدر */}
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

        {/* روابط النافبار */}
        <motion.nav
          className={`nav-links-login ${isMenuOpen ? "active" : ""}`}
        >
          <Link to="/Home">Home</Link>
         <Link to="/Aboutalborg">About Al Borg</Link>


          {/* ✅ Dropdown Services */}
          <div className="dropdown">
            <span className="dropbtn">Services ▾</span>
            <div className="dropdown-content">
              <Link to="/branches">Branches</Link>
              <Link to="/tests">Tests & Packages</Link>
            </div>
          </div>
        </motion.nav>

        {/* رقم الخط الساخن + زرار */}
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

      {/* ✅ محتوى صفحة About */}
      <div className="about-page">
        {sections.map((sec, index) => (
          <div
            className={`about-section ${index % 2 === 0 ? "normal" : "reverse"}`}
            key={index}
          >
            {/* الصورة */}
            <motion.div
              className="about-image"
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img src={sec.img} alt={sec.title} />
            </motion.div>

            {/* النص */}
            <motion.div
              className="about-text"
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h2>{sec.title}</h2>
              <p>{sec.text}</p>
            </motion.div>
          </div>



        ))}
      </div>
      {/* ✅ الفوتر */}
      <motion.footer
  className="footer-banner"
  initial={{ y: 150, opacity: 0 }}
  whileInView={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.3 }}
  viewport={{ once: true }}
>
  {/* روابط الفوتر */}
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

  {/* رقم الخط الساخن */}
  <h2 className="footer-number">19911</h2>

  {/* أيقونات السوشيال */}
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

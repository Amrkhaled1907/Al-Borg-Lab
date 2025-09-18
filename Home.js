
import { useEffect, useRef,useState } from "react";
import gsap from "gsap";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaLocationArrow,
  FaFileAlt,
  FaHeartbeat,
  FaAward,
  FaSmile,
  FaBuilding,
  FaFlask,
  FaFacebookF,
  FaInstagram,
  FaBars, FaTimes
} from "react-icons/fa";
import { MdOutlineMedicalServices } from "react-icons/md";
import { AiFillCrown } from "react-icons/ai";
import { BsCheckCircleFill } from "react-icons/bs";
import { FaShoppingCart } from "react-icons/fa"; // ✅ أضفنا أيقونة السلة
import { useContext } from "react";

import AOS from "aos";
import "aos/dist/aos.css";
import "./Home.css";

export default function Home() {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
    const toggleMenu = () => {
      setIsMenuOpen(!isMenuOpen);
    };
    

  // ✅ الخدمات
  const services = [
    {
      icon: <MdOutlineMedicalServices className="card-icon" />,
      title: "House Visits",
      desc: "Get medical services at home",
    },
    {
      icon: <FaLocationArrow className="card-icon" />,
      title: "Branch Locator",
      desc: "Find the nearest branch",
    },
    {
      icon: <FaFileAlt className="card-icon" />,
      title: "My Results",
      desc: "Check your test results online",
    },
    {
      icon: <FaHeartbeat className="card-icon" />,
      title: "Health Packages",
      desc: "Comprehensive health checkups",
    },
    {
      icon: <AiFillCrown className="card-icon" />,
      title: "Al Borg Elite",
      desc: "Exclusive membership benefits",
    },
    {
      icon: <BsCheckCircleFill className="card-icon" />,
      title: "Medical Approvals",
      desc: "Get fast medical approvals",
    },
  ];

  // ✅ باقات الصحة
  const healthPackages = [
    { image: "/2-1.jpg", title: "Glucose 2 Hours profile", price: "200 EGP" },
    { image: "/2-1.jpg", title: "Glucose Blood Curve", price: "1055 EGP" },
    {
      image: "/2-1.jpg",
      title: "Glucose Tolerance Curve (GTT)",
      price: "880 EGP",
    },
    { image: "/2-1.jpg", title: "T.B Film ( 3 Samples)", price: "455 EGP" },
    { image: "/2-1.jpg", title: "Glucose 1. 1/2 Hours profile", price: "200 EGP" },
    { image: "/2-1.jpg", title: "T.B Film ( 5 Samples)", price: "760 EGP" },
    { image: "/2-1.jpg", title: "Glucose 1 Hour Profile", price: "200 EGP" },
   { image: "/2-1.jpg", title: "Calcium", price: "235 EGP" },
  ];

  // ✅ الإحصائيات
  const facts = [
    { icon: <FaAward className="fact-icon" />, number: "30+", label: "Years of Experience" },
    { icon: <FaSmile className="fact-icon" />, number: "1,000,000+", label: "Happy Customers" },
    { icon: <FaBuilding className="fact-icon" />, number: "250+", label: "Branches" },
    { icon: <FaFlask className="fact-icon" />, number: "10,000+", label: "Medical Tests" },
  ];

  return (
    <div className="home-page">
      {/* ✅ الهيدر */}
      <motion.header
        className="header"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9 }}
      >
        {/* اللوجو */}
        <motion.div
          className="logo"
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
          <Link to="/Home" className="">Home</Link>
          <Link to="/about">About Al Borg</Link>
          


          {/* ✅ Dropdown Services */}
  <div className="dropdown">
    <span className="dropbtn">Services ▾</span>
    <div className="dropdown-content">
      <Link to="/branches">Branches</Link>
      <Link to="/tests">Tests & packages</Link>
      
    </div>
  </div>
</motion.nav>
        {/* رقم الخط الساخن */}
        <motion.div
          className="header-buttons"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
        
          <Link to="/login" className="login-btn">Login</Link>
          
          <h2>19911</h2>
        </motion.div>
      </motion.header>

      {/* ✅ البانر */}
      <motion.section
        className="hero-section"
        style={{ backgroundImage: "url('/panner.jpg')" }}
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2 }}
      ></motion.section>

      {/* ✅ الخدمات */}
      <div className="services-section-wrapper">
        <div className="services-section">
          <h2 className="services-title">Services</h2>
          
          <div className="tests-grid">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="test-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px black" }}
              >
                {service.icon}
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ✅ باقات الصحة */}
      <div className="health-packages-wrapper">
        <div className="Health-section">
          <h2 className="Health-title">Health Packages</h2>
          <p className="health-subtitle">Choose from our tailored health packages</p>
          <div className="packages-grid">
            {healthPackages.map((pkg, index) => (
              <motion.div
                key={index}
                className="package-card"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="package-image">
                  <img src={pkg.image} alt={pkg.title} />
                </div>
                <div className="package-content">
                  <h3>{pkg.title}</h3>
                  <p>{pkg.price}</p>
                  <button className="reservation-btn">Reservation</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ✅ الإحصائيات */}
      <div className="facts-wrapper">
        <h2 className="facts-title">Facts & Figures about AlBorg</h2>
        <div className="facts-grid">
          {facts.map((fact, index) => (
            <motion.div
              key={index}
              className="fact-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              viewport={{ once: true }}
            >
              {fact.icon}
              <h3>{fact.number}</h3>
              <p>{fact.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ✅ الأبلكيشن */}
      <motion.div
        className="facts-wrapper"
        initial={{ opacity: 0, y: 90 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        viewport={{ once: true }}
      >
        <motion.div
          className="app-section"
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, }}
          viewport={{ once: true }}
        >
          <div className="app-content">
            <h3>
              <em>Presenting the all new Al Borg App!</em>
            </h3>
            <p>
              The App features different options that let you book home visits, search
              for a specific test, locate nearest labs, access smart reports and much more.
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
      </motion.div>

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

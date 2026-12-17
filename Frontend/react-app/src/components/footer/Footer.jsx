import React, { useContext } from "react";
import "./Footer.css";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../AuthContext";
import Brand from "../Brand.jsx";

const Footer = () => {
  const navigate = useNavigate();
  const authCtx = useContext(AuthContext);

  const handleAppointment = () => {
    if (authCtx.isLoggedIn) {
      const role = localStorage.getItem("role");
      navigate(role === "doctor" ? "/doctor-dashboard" : "/patient-dashboard");
    } else {
      navigate("/login");
    }
  };

  return (
    <footer className="footer-container">
      <div className="footer-top">
        <div className="footer-col footer-brand-col">
          <Brand />
          <p className="footer-tagline">
            Thoughtful tools for a more connected healthcare experience.
          </p>
        </div>

        <div className="footer-col">
          <h2>Explore</h2>
          <Link to="/services">Our services</Link>
          <Link to="/about-us">About Velora</Link>
          <button type="button" onClick={handleAppointment}>Appointments</button>
        </div>

        <div className="footer-col footer-cta-col">
          <h2>Here for your next step.</h2>
          <p>Get started with an easier way to manage your care.</p>
          <button className="footer-cta-button" type="button" onClick={handleAppointment}>
            Book an appointment <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Velora Health</span>
        <span>Care, made easier.</span>
      </div>
    </footer>
  );
};

export default Footer;

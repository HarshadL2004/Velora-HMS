import React, { useContext } from "react";
import "./Main.css";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../AuthContext.jsx";

const Main = () => {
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
    <main>
      <section className="home-hero">
        <div className="home-hero-inner">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-dot" /> CARE THAT MOVES WITH YOU</span>
            <h1>Healthcare, made <span>easier.</span></h1>
            <p className="hero-description">
              Spend less time coordinating care and more time feeling your best.
              Connect with doctors and manage appointments in one simple place.
            </p>
            <div className="hero-actions">
              <button className="primary-action" type="button" onClick={handleAppointment}>
                Book an appointment <span aria-hidden="true">→</span>
              </button>
              <button className="secondary-action" type="button" onClick={() => navigate("/services")}>
                Explore our services
              </button>
            </div>
            <div className="hero-note">
              <span className="hero-note-icon" aria-hidden="true">✓</span>
              <span>Simple scheduling. More time for what matters.</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Doctor and hospital illustration">
            <div className="hero-orbit hero-orbit-one" />
            <div className="hero-orbit hero-orbit-two" />
            <div className="hero-art-window">
              <img src="/Loader.png" alt="" className="hero-art-image" />
            </div>
            <div className="hero-floating-card">
              <span className="floating-icon" aria-hidden="true">✚</span>
              <span><strong>Care, connected</strong><small>Patients & doctors in sync</small></span>
            </div>
            <span className="hero-sparkle sparkle-one" aria-hidden="true">✦</span>
            <span className="hero-sparkle sparkle-two" aria-hidden="true">✧</span>
          </div>
        </div>
        <div className="hero-bottom-line">
          <span>YOUR HEALTH JOURNEY, ALL IN ONE PLACE</span>
          <span className="hero-bottom-rule" />
          <span>DESIGNED AROUND YOU</span>
        </div>
      </section>

      <section className="care-section">
        <div className="section-heading">
          <span className="eyebrow">A BETTER WAY TO MANAGE CARE</span>
          <h2>Everything you need, <span>in one place.</span></h2>
          <p>Thoughtful tools to make every step of your care journey feel simpler.</p>
        </div>
        <div className="care-grid">
          <article className="care-card">
            <span className="care-icon appointment-icon" aria-hidden="true">▦</span>
            <h3>Appointments, simplified</h3>
            <p>Find a time that works for you and keep your upcoming visits organized.</p>
            <button type="button" onClick={handleAppointment}>Book a visit <span aria-hidden="true">→</span></button>
          </article>
          <article className="care-card">
            <span className="care-icon doctor-icon" aria-hidden="true">✚</span>
            <h3>Care from your doctor</h3>
            <p>Discover available care and make it easier to stay connected with your provider.</p>
            <button type="button" onClick={() => navigate("/services")}>Explore services <span aria-hidden="true">→</span></button>
          </article>
          <article className="care-card">
            <span className="care-icon dashboard-icon" aria-hidden="true">⌘</span>
            <h3>Your care, in view</h3>
            <p>Use a personal dashboard to keep the details of your care close at hand.</p>
            <button type="button" onClick={handleAppointment}>Open your dashboard <span aria-hidden="true">→</span></button>
          </article>
        </div>
      </section>

      <section className="home-cta">
        <div>
          <span className="eyebrow">A MORE PERSONAL HEALTHCARE EXPERIENCE</span>
          <h2>Ready to make care feel easier?</h2>
          <p>Get started with Velora Health today.</p>
        </div>
        <button className="primary-action" type="button" onClick={handleAppointment}>
          Get started <span aria-hidden="true">→</span>
        </button>
      </section>
    </main>
  );
};

export default Main;

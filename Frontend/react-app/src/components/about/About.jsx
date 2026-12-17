import React from "react";
import "./About.css";
import { useNavigate } from "react-router-dom";

const AboutUs = () => {
  const navigate = useNavigate();

  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="eyebrow">ABOUT VELORA HEALTH</span>
          <h1>Better care starts with a simpler experience.</h1>
          <p>
            We bring patients and healthcare professionals together with
            thoughtful tools that make everyday care easier to navigate.
          </p>
          <button className="about-primary-action" type="button" onClick={() => navigate("/services")}>
            Explore what we do <span aria-hidden="true">→</span>
          </button>
        </div>
        <div className="about-hero-art" aria-hidden="true">
          <span className="about-art-cross">+</span>
          <span className="about-art-circle about-circle-one" />
          <span className="about-art-circle about-circle-two" />
          <span className="about-art-caption">Care, connected.</span>
        </div>
      </section>

      <section className="about-story">
        <div className="about-story-heading">
          <span className="eyebrow">OUR APPROACH</span>
          <h2>Healthcare should feel more human.</h2>
        </div>
        <div className="about-story-copy">
          <p>
            Managing care can feel complicated. Velora Health is designed to
            make the practical parts clearer, from finding an appointment to
            keeping track of the next step.
          </p>
          <p>
            Patients and doctors each get a straightforward experience built
            around their needs, with the goal of making every interaction feel
            more connected.
          </p>
        </div>
      </section>

      <section className="about-values">
        <div className="section-heading">
          <span className="eyebrow">WHAT GUIDES US</span>
          <h2>Care that keeps people <span>at the center.</span></h2>
        </div>
        <div className="about-values-grid">
          <article className="about-value-card">
            <span className="about-value-number">01</span>
            <h3>Clarity</h3>
            <p>Helpful, easy-to-use tools for common care and scheduling needs.</p>
          </article>
          <article className="about-value-card">
            <span className="about-value-number">02</span>
            <h3>Connection</h3>
            <p>A shared space that helps patients and doctors stay in sync.</p>
          </article>
          <article className="about-value-card">
            <span className="about-value-number">03</span>
            <h3>Thoughtfulness</h3>
            <p>A calmer digital experience, designed around real people.</p>
          </article>
        </div>
      </section>
    </main>
  );
};

export default AboutUs;

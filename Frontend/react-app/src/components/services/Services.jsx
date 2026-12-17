import React from "react";
import "./Services.css";
import { useNavigate } from "react-router-dom";
import Button from "../Button.jsx";

const Services = () => {
  const navigate = useNavigate();

  return (
    <div className="services-page">
       
      {/* Hero */}
      <section className="services-hero">
        <h1>Our Services</h1>
        <p>
          Comprehensive healthcare solutions designed for patients,
          doctors, and hospitals.
        </p>
      </section>

      {/* Services Grid */}
      <section className="services-section">
        <div className="services-grid">

          <div className="service-card">
            <h3>Patient Appointment Booking</h3>
            <p>
              Book appointments with doctors easily based on real-time
              availability and preferred time slots.
            </p>
          </div>

          <div className="service-card">
            <h3>Doctor Availability Management</h3>
            <p>
              Doctors can manage, update, and control their schedules
              efficiently through dashboards.
            </p>
          </div>

          <div className="service-card">
            <h3>Secure User Authentication</h3>
            <p>
              Role-based authentication for patients and doctors to
              ensure data privacy and secure access.
            </p>
          </div>

          <div className="service-card">
            <h3>Role-Based Dashboards</h3>
            <p>
              Personalized dashboards for patients and doctors with
              relevant actions and information.
            </p>
          </div>

          <div className="service-card">
            <h3>Appointment History</h3>
            <p>
              Patients can track past and upcoming appointments while
              doctors can manage bookings efficiently.
            </p>
          </div>

          <div className="service-card">
            <h3>Scalable Hospital System</h3>
            <p>
              Designed to support clinics, hospitals, and multi-specialty
              healthcare institutions.
            </p>
          </div>

        </div>
          </section>
          

      {/* CTA */}
      <section className="services-cta">
        <h2>Experience Smart Healthcare Management</h2>
        <Button
          className="btn btn-primary btn-lg"
          text="Get Started"
          onClick={() => navigate("/register")}
        />
      </section>
      
    </div>
  );
};

export default Services;

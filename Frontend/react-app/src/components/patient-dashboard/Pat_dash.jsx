import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../AuthContext.jsx";
import { apiRequest } from "../../api.js";
import Brand from "../Brand.jsx";
import "./Pat_dash.css";

const formatSpecialization = (specialization = "") =>
  specialization
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

const PatientDashboard = () => {
  const navigate = useNavigate();
  const { isLoggedIn, role } = useContext(AuthContext);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);
  const [bookingId, setBookingId] = useState(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isLoggedIn || role !== "patient") {
      navigate(role === "doctor" ? "/doctor-dashboard" : "/login", {
        replace: true,
      });
      return undefined;
    }

    let active = true;
    const loadDashboard = async () => {
      setLoading(true);
      setError("");

      try {
        const [doctorList, patientAppointments] = await Promise.all([
          apiRequest("/api/doctors/doctors/"),
          apiRequest("/api/appointments/"),
        ]);
        const doctorsWithSlots = await Promise.all(
          doctorList.map(async (doctor) => ({
            ...doctor,
            slots: await apiRequest(
              `/api/doctors/doctor/${doctor.id}/slots/`
            ),
          }))
        );

        if (active) {
          setDoctors(doctorsWithSlots);
          setAppointments(patientAppointments);
        }
      } catch (requestError) {
        if (active) {
          setError(requestError.message || "Unable to load your dashboard.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadDashboard();
    return () => {
      active = false;
    };
  }, [isLoggedIn, role, navigate, refreshKey]);

  useEffect(() => {
    const refreshOnFocus = () => {
      setRefreshKey((current) => current + 1);
    };

    window.addEventListener("focus", refreshOnFocus);
    return () => window.removeEventListener("focus", refreshOnFocus);
  }, []);

  const handleBookAppointment = async (doctorId, slot) => {
    setBookingId(slot.id);
    setNotice("");
    setError("");

    try {
      const appointment = await apiRequest("/api/appointments/", {
        method: "POST",
        body: JSON.stringify({ availability_id: slot.id }),
      });
      setAppointments((current) =>
        [...current, appointment].sort(
          (first, second) =>
            first.date.localeCompare(second.date) ||
            first.start_time.localeCompare(second.start_time)
        )
      );
      setDoctors((current) =>
        current.map((doctor) =>
          doctor.id === doctorId
            ? {
                ...doctor,
                slots: doctor.slots.filter(
                  (availableSlot) => availableSlot.id !== slot.id
                ),
              }
            : doctor
        )
      );
      setNotice("Your appointment is booked.");
    } catch (requestError) {
      if (requestError.status === 409) {
        try {
          const latestSlots = await apiRequest(
            `/api/doctors/doctor/${doctorId}/slots/`
          );
          setDoctors((current) =>
            current.map((doctor) =>
              doctor.id === doctorId
                ? { ...doctor, slots: latestSlots }
                : doctor
            )
          );
        } catch (refreshError) {
          setError(
            `${requestError.message} Could not refresh availability: ${refreshError.message}`
          );
          return;
        }
      }
      setError(requestError.message || "Unable to book this appointment.");
    } finally {
      setBookingId(null);
    }
  };

  if (!isLoggedIn || role !== "patient") {
    return null;
  }

  return (
    <main className="patient-dashboard">
      <div className="patient-dashboard-inner">
        <nav className="patient-dashboard-nav" aria-label="Patient dashboard">
          <Brand />
          <button
            type="button"
            className="patient-home-link"
            onClick={() => navigate("/")}
          >
            Back to home
          </button>
        </nav>

        <header className="dashboard-header">
          <span className="patient-eyebrow">YOUR CARE, IN ONE PLACE</span>
          <h1>Patient dashboard</h1>
          <p>Find a doctor, choose a time, and book your appointment.</p>
        </header>

        {error && <div className="patient-alert" role="alert">{error}</div>}
        {notice && <div className="patient-notice" role="status">{notice}</div>}

        <section className="patient-section">
          <div className="patient-section-heading">
            <div>
              <span className="patient-section-kicker">FIND THE RIGHT CARE</span>
              <h2>Book an appointment</h2>
            </div>
            <div className="patient-availability-actions">
              {!loading && (
                <span className="patient-section-count">
                  {doctors.length} {doctors.length === 1 ? "doctor" : "doctors"}
                </span>
              )}
              <button
                type="button"
                className="patient-refresh-button"
                disabled={loading}
                onClick={() => setRefreshKey((current) => current + 1)}
              >
                {loading ? "Refreshing…" : "Refresh times"}
              </button>
            </div>
          </div>

          {loading ? (
            <p className="patient-empty-state" role="status">Loading doctors and available times…</p>
          ) : doctors.length === 0 ? (
            <p className="patient-empty-state">
              No doctors are available yet. Please check back soon.
            </p>
          ) : (
            <div className="doctor-grid">
              {doctors.map((doctor) => (
                <article className="doctor-card" key={doctor.id}>
                  <div className="doctor-card-heading">
                    <span className="patient-doctor-avatar" aria-hidden="true">
                      {doctor.first_name?.charAt(0)}
                    </span>
                    <div>
                      <h3>Dr. {doctor.first_name} {doctor.last_name}</h3>
                      <p>{formatSpecialization(doctor.specialization)}</p>
                    </div>
                  </div>
                  <p className="doctor-fee">Consultation fee: {doctor.fees}</p>
                  <div className="slot-list">
                    <h4>Available times</h4>
                    {doctor.slots.length === 0 ? (
                      <p className="no-slots">No upcoming times available.</p>
                    ) : (
                      doctor.slots.map((slot) => (
                        <div className="patient-slot" key={slot.id}>
                          <span>
                            <strong>{formatDate(slot.date)}</strong>
                            <small>
                              {slot.start_time.slice(0, 5)} – {slot.end_time.slice(0, 5)}
                            </small>
                          </span>
                          <button
                            type="button"
                            className="slot-btn"
                            disabled={bookingId === slot.id}
                            onClick={() => handleBookAppointment(doctor.id, slot)}
                          >
                            {bookingId === slot.id ? "Booking…" : "Book"}
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="patient-section patient-appointments">
          <div className="patient-section-heading">
            <div>
              <span className="patient-section-kicker">YOUR SCHEDULE</span>
              <h2>My appointments</h2>
            </div>
            <span className="patient-section-count">
              {appointments.length} {appointments.length === 1 ? "appointment" : "appointments"}
            </span>
          </div>
          {loading ? (
            <p className="patient-empty-state">Loading your appointments…</p>
          ) : appointments.length === 0 ? (
            <p className="patient-empty-state">
              You do not have any appointments yet. Book a time above to see it here.
            </p>
          ) : (
            <ul className="patient-appointment-list">
              {appointments.map((appointment) => (
                <li className="patient-appointment" key={appointment.id}>
                  <div>
                    <strong>{appointment.doctor_name}</strong>
                    <span>{formatSpecialization(appointment.specialization)}</span>
                  </div>
                  <div className="patient-appointment-time">
                    <strong>{formatDate(appointment.date)}</strong>
                    <span>
                      {appointment.start_time.slice(0, 5)} – {appointment.end_time.slice(0, 5)}
                    </span>
                  </div>
                  <span className="appointment-status">
                    {appointment.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
};

export default PatientDashboard;

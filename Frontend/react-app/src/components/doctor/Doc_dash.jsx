import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../AuthContext.jsx";
import { apiRequest } from "../../api.js";
import Brand from "../Brand.jsx";
import "./Doc_dash.css";

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const { isLoggedIn, role } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [availability, setAvailability] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profileMissing, setProfileMissing] = useState(false);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState(null);

  useEffect(() => {
    if (!isLoggedIn || role !== "doctor") {
      navigate(role === "patient" ? "/patient-dashboard" : "/login", {
        replace: true,
      });
      return undefined;
    }

    let active = true;
    const loadDashboard = async () => {
      setLoading(true);
      setError("");

      try {
        const [doctorProfile, doctorAvailability, doctorAppointments] =
          await Promise.all([
            apiRequest("/api/doctors/doctor/profile/"),
            apiRequest("/api/doctors/doctor/availability/"),
            apiRequest("/api/appointments/"),
          ]);
        if (active) {
          setProfile(doctorProfile);
          setAvailability(doctorAvailability);
          setAppointments(doctorAppointments);
        }
      } catch (requestError) {
        if (active && requestError.status === 404) {
          setProfileMissing(true);
        } else if (active) {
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
  }, [isLoggedIn, role, navigate]);

  const handleRemoveAvailability = async (slotId) => {
    setError("");
    setRemovingId(slotId);
    try {
      await apiRequest(`/api/doctors/doctor/availability/${slotId}/`, {
        method: "DELETE",
      });
      setAvailability((slots) => slots.filter((slot) => slot.id !== slotId));
    } catch (requestError) {
      setError(requestError.message || "Unable to remove this availability.");
    } finally {
      setRemovingId(null);
    }
  };

  if (!isLoggedIn || role !== "doctor") {
    return null;
  }

  return (
    <main className="doctor-dashboard">
      <div className="doctor-dashboard-inner">
        <nav className="doctor-dashboard-nav" aria-label="Doctor dashboard">
          <Brand />
          <button type="button" className="doctor-home-link" onClick={() => navigate("/")}>
            Back to home
          </button>
        </nav>

        <header className="doctor-header">
          <div>
            <span className="doctor-eyebrow">YOUR WORKSPACE</span>
            <h1>Doctor dashboard</h1>
            <p>Manage your profile and availability in one place.</p>
          </div>
          {profile && (
            <div className="doctor-welcome">
              <span className="doctor-avatar" aria-hidden="true">
                {profile.first_name?.charAt(0)}
              </span>
              <span>Welcome, Dr. {profile.first_name}</span>
            </div>
          )}
        </header>

        {error && <div className="doctor-alert" role="alert">{error}</div>}

        {loading ? (
          <div className="doctor-loading" role="status">Loading your dashboard…</div>
        ) : profileMissing ? (
          <section className="doctor-empty-state">
            <h2>Complete your doctor profile</h2>
            <p>Add your professional details before managing availability.</p>
            <button
              type="button"
              className="doctor-primary-button"
              onClick={() => navigate("/doctor/create-profile")}
            >
              Create profile
            </button>
          </section>
        ) : profile ? (
          <div className="doctor-dashboard-grid">
            <section className="doctor-panel doctor-profile">
              <div className="doctor-panel-heading">
                <div>
                  <span className="doctor-section-kicker">PROFILE</span>
                  <h2>My profile</h2>
                </div>
              </div>
              <p className="doctor-profile-name">
                Dr. {profile.first_name} {profile.last_name}
              </p>
              <p className="doctor-profile-specialty">
                {profile.specialization?.replaceAll("_", " ")}
              </p>
              <div className="doctor-profile-details">
                <p><span>Email</span>{profile.email}</p>
                <p><span>Phone</span>{profile.phone_number}</p>
                <p><span>Consultation fee</span>{profile.fees}</p>
              </div>
            </section>

            <section className="doctor-panel availability-section">
              <div className="doctor-panel-heading">
                <div>
                  <span className="doctor-section-kicker">SCHEDULE</span>
                  <h2>My availability</h2>
                </div>
                <button
                  type="button"
                  className="doctor-primary-button"
                  onClick={() => navigate("/doctor/availability")}
                >
                  Add availability
                </button>
              </div>

              {availability.length === 0 ? (
                <p className="doctor-empty-copy">
                  No availability added yet. Create a slot to let patients see when you are available.
                </p>
              ) : (
                <ul className="availability-list">
                  {availability.map((slot) => {
                    const expired =
                      slot.is_available &&
                      new Date(`${slot.date}T${slot.start_time}`) <= new Date();
                    const availabilityStatus = !slot.is_available
                      ? "unavailable"
                      : expired
                        ? "expired"
                        : "available";

                    return (
                      <li className="availability-item" key={slot.id}>
                        <div>
                          <strong>
                            {new Date(`${slot.date}T00:00:00`).toLocaleDateString(
                              undefined,
                              { month: "short", day: "numeric", year: "numeric" }
                            )}
                          </strong>
                          <span>
                            {slot.start_time.slice(0, 5)} – {slot.end_time.slice(0, 5)}
                          </span>
                        </div>
                        <div className="availability-item-actions">
                          <span className={`availability-status ${availabilityStatus}`}>
                            {availabilityStatus === "expired"
                              ? "Expired"
                              : availabilityStatus === "available"
                                ? "Available"
                                : "Unavailable"}
                          </span>
                          <button
                            type="button"
                            className="availability-remove"
                            disabled={removingId === slot.id}
                            onClick={() => handleRemoveAvailability(slot.id)}
                          >
                            {removingId === slot.id ? "Removing…" : "Remove"}
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>

            <section className="doctor-panel appointments-section">
              <div className="doctor-panel-heading">
                <div>
                  <span className="doctor-section-kicker">PATIENT CARE</span>
                  <h2>My appointments</h2>
                </div>
              </div>
              {appointments.length === 0 ? (
                <p className="doctor-empty-copy">
                  There are no appointments to show yet.
                </p>
              ) : (
                <ul className="doctor-appointment-list">
                  {appointments.map((appointment) => (
                    <li className="doctor-appointment-item" key={appointment.id}>
                      <div>
                        <strong>{appointment.patient_name}</strong>
                        <span>{appointment.specialization?.replaceAll("_", " ")}</span>
                      </div>
                      <div>
                        <strong>
                          {new Date(`${appointment.date}T00:00:00`).toLocaleDateString(
                            undefined,
                            { month: "short", day: "numeric", year: "numeric" }
                          )}
                        </strong>
                        <span>
                          {appointment.start_time.slice(0, 5)} – {appointment.end_time.slice(0, 5)}
                        </span>
                      </div>
                      <span className="doctor-appointment-status">
                        {appointment.status}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        ) : null}
      </div>
    </main>
  );
};

export default DoctorDashboard;

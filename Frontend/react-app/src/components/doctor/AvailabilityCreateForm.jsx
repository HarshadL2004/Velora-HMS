import React, { useContext, useEffect, useState } from "react";
import "./AvailabilityCreateForm.css";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../AuthContext.jsx";
import { apiRequest } from "../../api.js";
import Brand from "../Brand.jsx";

const AvailabilityCreateForm = () => {
  const navigate = useNavigate();
  const { isLoggedIn, role } = useContext(AuthContext);
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [isAvailable, setIsAvailable] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isLoggedIn || role !== "doctor") {
      navigate(role === "patient" ? "/patient-dashboard" : "/login", {
        replace: true,
      });
    }
  }, [isLoggedIn, role, navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (endTime <= startTime) {
      setError("End time must be later than start time.");
      return;
    }

    setSaving(true);
    try {
      await apiRequest("/api/doctors/doctor/availability/", {
        method: "POST",
        body: JSON.stringify({
          date,
          start_time: startTime,
          end_time: endTime,
          is_available: isAvailable,
        }),
      });
      navigate("/doctor-dashboard", { replace: true });
    } catch (requestError) {
      setError(requestError.message || "Unable to save availability.");
    } finally {
      setSaving(false);
    }
  };

  if (!isLoggedIn || role !== "doctor") {
    return null;
  }

  return (
    <main className="auth-page">
      <div className="auth-card availability-card">
        <div className="doctor-form-top">
          <Brand />
          <button
            type="button"
            className="doctor-home-link"
            onClick={() => navigate("/doctor-dashboard")}
          >
            Back to dashboard
          </button>
        </div>
        <h1 className="auth-title">Add availability</h1>
        <p className="auth-subtitle">Choose when patients can book with you.</p>

        {error && <div className="doctor-alert" role="alert">{error}</div>}

        <form className="availability-form" onSubmit={handleSubmit}>
          <label htmlFor="availability-date">Date</label>
          <input
            id="availability-date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
          />

          <div className="availability-time-fields">
            <div>
              <label htmlFor="availability-start">Start time</label>
              <input
                id="availability-start"
                type="time"
                value={startTime}
                onChange={(event) => setStartTime(event.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="availability-end">End time</label>
              <input
                id="availability-end"
                type="time"
                value={endTime}
                onChange={(event) => setEndTime(event.target.value)}
                required
              />
            </div>
          </div>

          <label className="availability-toggle">
            <input
              type="checkbox"
              checked={isAvailable}
              onChange={(event) => setIsAvailable(event.target.checked)}
            />
            <span>Patients can book this time</span>
          </label>

          <button className="auth-btn" type="submit" disabled={saving}>
            {saving ? "Saving availability…" : "Save availability"}
          </button>
        </form>
      </div>
    </main>
  );
};

export default AvailabilityCreateForm;

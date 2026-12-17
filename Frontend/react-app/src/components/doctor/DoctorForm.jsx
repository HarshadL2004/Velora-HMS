import React, { useContext, useEffect, useState } from "react";
import "./DoctorForm.css";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../AuthContext.jsx";
import { apiRequest } from "../../api.js";
import Brand from "../Brand.jsx";

const DoctorForm = () => {
  const navigate = useNavigate();
  const { isLoggedIn, role } = useContext(AuthContext);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [phone, setPhone] = useState("");
  const [fees, setFees] = useState("");
  const [address, setAddress] = useState("");
  const [bio, setBio] = useState("");
  const [image, setImage] = useState(null);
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
    setSaving(true);

    const formData = new FormData();
    formData.append("first_name", firstName);
    formData.append("last_name", lastName);
    formData.append("specialization", specialization);
    formData.append("phone_number", phone);
    formData.append("fees", fees);
    formData.append("address", address);
    formData.append("bio", bio);
    if (image) {
      formData.append("image", image);
    }

    try {
      await apiRequest("/api/doctors/doctor/profile/", {
        method: "POST",
        body: formData,
      });
      navigate("/doctor-dashboard", { replace: true });
    } catch (requestError) {
      setError(requestError.message || "Unable to save your profile.");
    } finally {
      setSaving(false);
    }
  };

  if (!isLoggedIn || role !== "doctor") {
    return null;
  }

  return (
    <main className="auth-page">
      <div className="auth-card wide">
        <div className="doctor-form-top">
          <Brand />
          <button type="button" className="doctor-home-link" onClick={() => navigate("/")}>
            Back to home
          </button>
        </div>
        <h1 className="auth-title">Create your doctor profile</h1>
        <p className="auth-subtitle">Add your professional details to continue.</p>

        {error && <div className="doctor-alert" role="alert">{error}</div>}

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-col">
            <label htmlFor="doctor-first-name">First name</label>
            <input
              id="doctor-first-name"
              type="text"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              placeholder="Enter first name"
              autoComplete="given-name"
              required
            />

            <label htmlFor="doctor-specialization">Specialization</label>
            <select
              id="doctor-specialization"
              value={specialization}
              onChange={(event) => setSpecialization(event.target.value)}
              required
            >
              <option value="">Select specialization</option>
              <option value="cardiologist">Cardiologist</option>
              <option value="dermatologist">Dermatologist</option>
              <option value="neurologist">Neurologist</option>
              <option value="orthopedic">Orthopedic</option>
              <option value="pediatrician">Pediatrician</option>
              <option value="gynecologist">Gynecologist</option>
              <option value="psychiatrist">Psychiatrist</option>
              <option value="dentist">Dentist</option>
              <option value="general_physician">General physician</option>
            </select>

            <label htmlFor="doctor-address">Practice address</label>
            <textarea
              id="doctor-address"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              placeholder="Enter your practice address"
              required
            />
          </div>

          <div className="form-col">
            <label htmlFor="doctor-last-name">Last name</label>
            <input
              id="doctor-last-name"
              type="text"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              placeholder="Enter last name"
              autoComplete="family-name"
              required
            />

            <label htmlFor="doctor-phone">Phone number</label>
            <input
              id="doctor-phone"
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="Enter phone number"
              autoComplete="tel"
              required
            />

            <label htmlFor="doctor-fees">Consultation fee</label>
            <input
              id="doctor-fees"
              type="number"
              min="0"
              step="0.01"
              value={fees}
              onChange={(event) => setFees(event.target.value)}
              placeholder="Enter consultation fee"
              required
            />
          </div>

          <div className="form-full">
            <label htmlFor="doctor-image">Profile image (optional)</label>
            <input
              id="doctor-image"
              type="file"
              accept="image/*"
              onChange={(event) => setImage(event.target.files?.[0] || null)}
            />

            <label htmlFor="doctor-bio">About you (optional)</label>
            <textarea
              id="doctor-bio"
              value={bio}
              onChange={(event) => setBio(event.target.value)}
              placeholder="Share a short professional bio"
            />

            <button type="submit" className="auth-btn" disabled={saving}>
              {saving ? "Saving profile…" : "Create profile"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default DoctorForm;

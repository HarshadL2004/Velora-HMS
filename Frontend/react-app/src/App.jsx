import "./App.css";
import Header from "./components/header/Header.jsx";
import Main from "./components/main/Main.jsx";
import Footer from "./components/footer/Footer.jsx";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Login from "./components/login/Login.jsx";
import Register from "./components/register/Register.jsx";
import Pat_dash from "./components/patient-dashboard/Pat_dash.jsx";
import Doc_dash from "./components/doctor/Doc_dash.jsx";
import AuthProvider from "./AuthContext.jsx";
import About from "./components/about/About.jsx";
import Services from "./components/services/Services.jsx";
import Doc_detail from "./components/doctor/DoctorForm.jsx";
import AvailabilityCreateForm from "./components/doctor/AvailabilityCreateForm.jsx";
import AuthRedirect from "./AuthRedirect.jsx";

/* 🔹 Layout Controller */
const Layout = ({ children }) => {
  const location = useLocation();

  // Routes where Header & Footer should NOT appear
  const hideLayoutRoutes = [
    "/login",
    "/register",
    "/patient-dashboard",
    "/doctor-dashboard",
    "/doctor/create-profile",
    "/doctor/availability",
    "/doctor_details",
    "/doctor_availablity",
    "/auth-redirect"
  ];

  const hideLayout = hideLayoutRoutes.includes(location.pathname);

  return (
    <>
      {!hideLayout && <Header />}
      {children}
      {!hideLayout && <Footer />}
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/about-us" element={<About />} />

            {/* Auth & Dashboards (NO Header/Footer) */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/patient-dashboard" element={<Pat_dash />} />
            <Route path="/doctor-dashboard" element={<Doc_dash />} />
            <Route path="/services" element={<Services />} />
            <Route path="/doctor/create-profile" element={<Doc_detail />} />
            <Route path="/doctor/availability" element={<AvailabilityCreateForm />} />
            <Route path="/doctor_create-profile" element={<Navigate to="/doctor/create-profile" replace />} />
            <Route path="/doctor_availablity" element={<Navigate to="/doctor/availability" replace />} />
            <Route path="/auth-redirect" element={<AuthRedirect />} />
            <Route path="*" element={<h1>404 Not Found</h1>} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

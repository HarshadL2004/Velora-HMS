import { createContext, useState } from "react";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const [role, setRole] = useState(
    localStorage.getItem("role")
  );

  const isPatient = role === "patient";
  const isDoctor = role === "doctor";

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        setIsLoggedIn,
        role,
        setRole,
        isPatient,
        isDoctor,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider; 
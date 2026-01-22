import { createContext, useState } from "react";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [isAuth, setIsAuth] = useState(
    localStorage.getItem("isAuth") === "true"
  );

  const [role, setRole] = useState(localStorage.getItem("role"));

  const login = (userRole) => {
    setIsAuth(true);
    setRole(userRole);
    localStorage.setItem("isAuth", "true");
    localStorage.setItem("role", userRole);
  };

  const logout = () => {
    setIsAuth(false);
    setRole(null);
    localStorage.clear();
  };

  return (
    <AuthContext.Provider value={{ isAuth, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
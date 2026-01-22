import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ role, children }) => {
  const isAuth = localStorage.getItem("isAuth");
  const userRole = localStorage.getItem("role");

  if (!isAuth) return <Navigate to="/login" />;
  if (role && role !== userRole) return <Navigate to="/login" />;

  return children;
};

export default ProtectedRoute;

import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Login.css";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = (role) => {
    login(role);
    navigate(role === "admin" ? "/admin/add" : "/home");
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2 className="login-title">Login Types</h2>

        <div className="login-boxes">
          {/* Customer */}
          <div
            className="login-box customer"
            onClick={() => handleLogin("customer")}
          >
            <h3>Customer Login</h3>
            <p>Browse & add products to cart</p>
          </div>

          {/* Admin */}
          <div
            className="login-box admin"
            onClick={() => handleLogin("admin")}
          >
            <h3>Admin Login</h3>
            <p>Add & manage products</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
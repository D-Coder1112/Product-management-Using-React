import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  const { cart } = useContext(CartContext);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h3>Product Management</h3>

      <div>
        {role === "admin" && (
          <>
            <Link to="/admin/add">Add Item</Link>
            <Link to="/admin/history">History</Link>
          </>
        )}

        {role === "customer" && (
          <>
            <Link to="/home">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>

            <Link to="/cart" className="cart-link">
              Cart
              {cart.length > 0 && (
                <span className="cart-badge">{cart.length}</span>
              )}
            </Link>
          </>
        )}

        <button onClick={logout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;

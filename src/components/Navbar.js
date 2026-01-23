import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const { cart } = useContext(CartContext);

  // ✅ Total quantity sum
  const cartCount = cart.reduce(
    (sum, item) => sum + item.cartQty,
    0
  );

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h3>D-CART</h3>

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

            {/* ✅ CART WITH BADGE */}
            <Link to="/cart" className="cart-link">
              Cart
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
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

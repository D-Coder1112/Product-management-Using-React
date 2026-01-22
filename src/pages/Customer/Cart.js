import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <div className="page">
      <div className="glass-card full-width">

        <h2 className="page-title">Your Cart</h2>

        {cart.length === 0 ? (
          <p className="empty-text">Your cart is empty</p>
        ) : (
          <div className="cart-grid">
            {cart.map((item) => (
              <div className="cart-card" key={item.id}>
                
                <h4 className="cart-item-name">{item.name}</h4>
                <p className="cart-price">₹{item.price}</p>

                <button
                  className="cart-remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Cart;

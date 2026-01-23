import { useContext, useState } from "react";
import { CartContext } from "../../context/CartContext";
import { ProductContext } from "../../context/ProductContext";
import { toast } from "react-toastify";

const Cart = () => {
  const {
    cart,
    increment,
    decrement,
    removeFromCart,
    clearCart
  } = useContext(CartContext);

  const { reduceStock } = useContext(ProductContext);

  const [showCheckout, setShowCheckout] = useState(false);
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("COD");

  // ✅ TOTAL CALCULATION
  const total = cart.reduce(
  (sum, item) => sum + Number(item.price) * item.cartQty,
  0
);


  // ✅ PLACE ORDER
  const placeOrder = () => {
    if (!address.trim()) {
      toast.error("Enter delivery address");
      return;
    }

    // Reduce stock in admin products
    reduceStock(cart);

    // Clear cart
    clearCart();

    setShowCheckout(false);
    setAddress("");
    setPayment("COD");

    toast.success("Order placed successfully 🎉");
  };

  return (
    <div className="page">
      <div className="glass-card full-width">
        <h2>Your Cart</h2>

        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          <>
            {cart.map((item) => (
              <div key={item.id} className="cart-row">
                
                {/* Product Info */}
                <h4>{item.name}</h4>
                <p>₹{item.price}</p>

                {/* Quantity Controls */}
                <div className="qty-controls">
                  <button
                    onClick={() => decrement(item.id)}
                  >
                    −
                  </button>

                  <span>{item.cartQuantity}</span>

                  <button
                    onClick={() => increment(item.id)}
                  >
                    +
                  </button>
                </div>

                {/* Remove */}
                <button
                  className="remove-btn"
                  onClick={() => {
                    removeFromCart(item.id);
                    toast.info("Item removed from cart");
                  }}
                >
                  Remove
                </button>
              </div>
            ))}

            <h3 className="cart-total">Total: ₹{total}</h3>

            <button
              className="buy-btn"
              onClick={() => setShowCheckout(true)}
            >
              Buy
            </button>
          </>
        )}

        {/* ===== CHECKOUT BOX ===== */}
        {showCheckout && (
          <div className="checkout-box">
            <h3>Checkout</h3>

            <textarea
              placeholder="Enter Delivery Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />

            <select
              value={payment}
              onChange={(e) => setPayment(e.target.value)}
            >
              <option value="COD">Cash on Delivery</option>
              <option value="CARD">Credit / Debit Card</option>
              <option value="UPI">UPI</option>
            </select>

            {/* CARD FIELDS */}
            {payment === "CARD" && (
              <>
                <input placeholder="Card Number" />
                <input placeholder="Expiry MM/YY" />
                <input placeholder="CVV" />
              </>
            )}

            {/* UPI FIELD */}
            {payment === "UPI" && (
              <input placeholder="Enter UPI ID" />
            )}

            <button
              className="place-order-btn"
              onClick={placeOrder}
            >
              Place Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;

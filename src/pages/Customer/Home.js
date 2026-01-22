import { toast } from "react-toastify";
import { useContext } from "react";
import { ProductContext } from "../../context/ProductContext";
import { CartContext } from "../../context/CartContext";

const Home = () => {
  const { products } = useContext(ProductContext);
  const { addToCart, removeFromCart, cart } = useContext(CartContext);

  const isInCart = (id) => cart.some((item) => item.id === id);

  return (
    <div className="page">
      <div className="glass-card full-width">

        <h2 className="page-title">Available Products</h2>

        <div className="product-grid">
          {products.length === 0 ? (
            <p>No products available</p>
          ) : (
            products.map((item) => (
              <div className="card product-card" key={item.id}>

                {/* Product Image */}
                {item.image && (
                  <img src={item.image} alt={item.name} className="product-img" />
                )}

                {/* Quantity Badge */}
                <span
                  className={`qty-badge ${
                    item.quantity <= 0 ? "out" :
                    item.quantity < 5 ? "low" : ""
                  }`}
                >
                  Qty: {item.quantity}
                </span>

                <h4>{item.name}</h4>

                <p className="price">₹{item.price}</p>

                <p
                  className={`stock ${
                    item.quantity <= 0 ? "out" :
                    item.quantity < 5 ? "low" : "in"
                  }`}
                >
                  {item.quantity <= 0
                    ? "Out of Stock"
                    : item.quantity < 5
                    ? "Low Stock"
                    : "In Stock"}
                </p>

                <div className="card-actions">
                  <button
                    disabled={item.quantity <= 0}
                    onClick={() => {
                      addToCart(item);
                      toast.success("Item added to cart 🛒");
                    }}
                  >
                    Add to Cart
                  </button>


                  {isInCart(item.id) && (
                    <button
                      className="remove-btn"
                      onClick={() => {
                        removeFromCart(item.id);
                        toast.info("Item removed from cart");
                      }}
                      >
                      Remove
                    </button>

                  )}
                </div>

              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};

export default Home;

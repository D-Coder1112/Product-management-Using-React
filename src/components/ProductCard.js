const ProductCard = ({ product, role, addToCart, removeFromCart }) => {
  const qty = Number(product.quantity);

  return (
    <div className="card product-card">
      {/* Quantity badge */}
      <span className={`qty-badge ${qty === 0 ? "out" : qty <= 5 ? "low" : ""}`}>
        Qty: {qty}
      </span>

      <h4>{product.name}</h4>
      <p className="price">₹{product.price}</p>

      {/* Stock indicator */}
      {qty === 0 ? (
        <span className="stock out">Out of Stock</span>
      ) : qty <= 5 ? (
        <span className="stock low">Low Stock</span>
      ) : (
        <span className="stock in">In Stock</span>
      )}

      {role === "customer" && (
        <>
          <button
            disabled={qty === 0}
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
          <button onClick={() => removeFromCart(product.id)}>
            Remove
          </button>
        </>
      )}
    </div>
  );
};

export default ProductCard;

import { useContext, useState } from "react";
import { ProductContext } from "../../context/ProductContext";
import { CartContext } from "../../context/CartContext";
import { toast } from "react-toastify";

const Home = () => {
  const { products } = useContext(ProductContext);

  // Updated CartContext functions
  const { addToCart, decreaseQty, cart } = useContext(CartContext);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortType, setSortType] = useState("default");

  const getCartItem = (id) => cart.find((item) => item.id === id);

  // ===== SEARCH =====
  const searchedProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  // ===== CATEGORY FILTER =====
  const filteredProducts =
    selectedCategory === "All"
      ? searchedProducts
      : searchedProducts.filter(
          (item) => item.category === selectedCategory
        );

  // ===== SORT =====
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortType === "priceLowHigh") {
      return Number(a.price) - Number(b.price);
    }
    if (sortType === "priceHighLow") {
      return Number(b.price) - Number(a.price);
    }
    if (sortType === "nameAZ") {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });

  return (
    <div className="page">
      <div className="glass-card full-width">

        <h2 className="page-title">Available Products</h2>

        {/* ===== FILTER BAR ===== */}
        <div className="filter-bar">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option>General</option>
            <option>Electronics</option>
            <option>Grocery</option>
            <option>Fashion</option>
          </select>

          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value="default">Sort By</option>
            <option value="priceLowHigh">Price: Low → High</option>
            <option value="priceHighLow">Price: High → Low</option>
            <option value="nameAZ">Name: A → Z</option>
          </select>
        </div>

        {/* ===== PRODUCTS ===== */}
        <div className="product-grid">
          {sortedProducts.length === 0 ? (
            <p>No products found</p>
          ) : (
            sortedProducts.map((item) => {
              const cartItem = getCartItem(item.id);
              const cartQty = cartItem ? cartItem.cartQty : 0;

              return (
                <div className="card product-card" key={item.id}>

                  {/* Image */}
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: "100%",
                        height: "140px",
                        objectFit: "cover",
                        borderRadius: "10px",
                        marginBottom: "10px"
                      }}
                    />
                  )}

                  {/* Quantity badge */}
                  <span className={`qty-badge ${
                    item.quantity <= 0 ? "out" :
                    item.quantity < 5 ? "low" : ""
                  }`}>
                    Stock: {item.quantity}
                  </span>

                  <h4>{item.name}</h4>
                  <p className="price">₹{item.price}</p>

                  <p className={`stock ${
                    item.quantity <= 0 ? "out" :
                    item.quantity < 5 ? "low" : "in"
                  }`}>
                    {item.quantity <= 0
                      ? "Out of Stock"
                      : item.quantity < 5
                      ? "Low Stock"
                      : "In Stock"}
                  </p>

                  {/* ===== CART CONTROLS ===== */}
                  <div className="card-actions">

                    {cartQty === 0 ? (
                      <button
                        disabled={item.quantity <= 0}
                        onClick={() => {
                          addToCart(item);
                          toast.success("Item added to cart 🛒");
                        }}
                      >
                        Add to Cart
                      </button>
                    ) : (
                      <div className="qty-controls">
                        <button
                          onClick={() => {
                            decreaseQty(item.id);
                            toast.info("Item quantity reduced");
                          }}
                        >−</button>

                        <span>{cartQty}</span>

                        <button
                          disabled={cartQty >= item.quantity}
                          onClick={() => {
                            addToCart(item);
                            toast.success("Item quantity increased");
                          }}
                        >+</button>
                      </div>
                    )}

                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
};

export default Home;

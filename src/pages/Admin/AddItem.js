import { toast } from "react-toastify";
import { useState, useContext } from "react";
import { ProductContext } from "../../context/ProductContext";

const AddItem = () => {
  const { addProduct } = useContext(ProductContext);

  const initialState = {
    image: "",
    name: "",
    price: "",
    quantity: "",
    category: "General",
  };

  const [product, setProduct] = useState(initialState);

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  addProduct({ ...product, id: Date.now() });

  // ✅ Toast instead of alert
  toast.success("Product added successfully ✅");

  // Reset fields
  setProduct({
    image: "",
    name: "",
    price: "",
    quantity: "",
    category: "General",
  });

  e.target.reset();
};


  return (
    <div className="page">
      <div className="glass-card">
        <h2>Add Product</h2>

        <form className="add-form" onSubmit={handleSubmit}>
          <input
            name="image"
            placeholder="Image URL (optional)"
            value={product.image}
            onChange={handleChange}
          />

          <input
            name="name"
            placeholder="Product Name"
            value={product.name}
            onChange={handleChange}
            required
          />

          <input
            name="price"
            type="number"
            placeholder="Price (₹)"
            value={product.price}
            onChange={handleChange}
            required
          />

          <input
            name="quantity"
            type="number"
            placeholder="Quantity"
            value={product.quantity}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={product.category}
            onChange={handleChange}
          >
            <option>General</option>
            <option>Electronics</option>
            <option>Grocery</option>
            <option>Fashion</option>
          </select>

          <button type="submit" className="full-btn">
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddItem;

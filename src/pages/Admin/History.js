import { useContext, useState } from "react";
import { ProductContext } from "../../context/ProductContext";
import { CartContext } from "../../context/CartContext";
import { toast } from "react-toastify";

const History = () => {
  const { products, updateProduct, deleteProduct } = useContext(ProductContext);
  const { removeDeletedProductFromCart } = useContext(CartContext);

  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  const startEdit = (product) => {
    setEditId(product.id);
    setEditData(product);
  };

  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });
  };

  const saveEdit = () => {
    updateProduct(editData);
    setEditId(null);
    toast.success("Product updated successfully ✏️");
  };

  // ✅ DELETE HANDLER
  const handleDelete = (id) => {
    deleteProduct(id);
    removeDeletedProductFromCart(id);
    toast.error("Product deleted permanently ❌");
  };

  return (
    <div className="page">
      <div className="glass-card full-width">
        <h2>Product History</h2>

        {products.length === 0 ? (
          <p>No products added yet</p>
        ) : (
          <table className="history-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Price (₹)</th>
                <th>Quantity</th>
                <th>Category</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {products.map((item) => (
                <tr key={item.id}>
                  {/* Name */}
                  <td>
                    {editId === item.id ? (
                      <input
                        name="name"
                        value={editData.name}
                        onChange={handleChange}
                      />
                    ) : (
                      item.name
                    )}
                  </td>

                  {/* Price */}
                  <td>
                    {editId === item.id ? (
                      <input
                        name="price"
                        value={editData.price}
                        onChange={handleChange}
                      />
                    ) : (
                      `₹${item.price}`
                    )}
                  </td>

                  {/* Quantity */}
                  <td>
                    {editId === item.id ? (
                      <input
                        name="quantity"
                        value={editData.quantity}
                        onChange={handleChange}
                      />
                    ) : (
                      item.quantity
                    )}
                  </td>

                  {/* Category */}
                  <td>
                    {editId === item.id ? (
                      <select
                        name="category"
                        value={editData.category}
                        onChange={handleChange}
                      >
                        <option>General</option>
                        <option>Electronics</option>
                        <option>Grocery</option>
                        <option>Fashion</option>
                      </select>
                    ) : (
                      item.category
                    )}
                  </td>

                  {/* Actions */}
                  <td>
                    {editId === item.id ? (
                      <button onClick={saveEdit} className="save-btn">
                        Save
                      </button>
                    ) : (
                      <>
                        <button
                          onClick={() => startEdit(item)}
                          className="edit-btn"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(item.id)}
                          className="delete-btn"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default History;

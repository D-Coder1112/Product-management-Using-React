import { createContext, useState } from "react";

export const ProductContext = createContext();

const ProductProvider = ({ children }) => {

  const [products, setProducts] = useState([]);

  // ADD or MERGE PRODUCT
  const addProduct = (newProduct) => {
    setProducts((prev) => {
      const existing = prev.find(
        (item) => item.name.toLowerCase() === newProduct.name.toLowerCase()
      );

      if (existing) {
        return prev.map((item) =>
          item.id === existing.id
            ? {
                ...item,
                quantity: Number(item.quantity) + Number(newProduct.quantity),
                price: newProduct.price || item.price,
                category: newProduct.category || item.category,
                image: newProduct.image || item.image,
              }
            : item
        );
      }

      return [...prev, newProduct];
    });
  };

  // UPDATE PRODUCT (Edit)
  const updateProduct = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === updatedProduct.id ? updatedProduct : item
      )
    );
  };

  // ✅ DELETE PRODUCT
  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <ProductContext.Provider
      value={{ products, addProduct, updateProduct, deleteProduct }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export default ProductProvider;

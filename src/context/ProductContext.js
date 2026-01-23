import { createContext, useState } from "react";

export const ProductContext = createContext();

const ProductProvider = ({ children }) => {

  const [products, setProducts] = useState([]);

  // ✅ ADD or MERGE PRODUCT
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

  // ✅ UPDATE PRODUCT (Edit in History)
  const updateProduct = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === updatedProduct.id ? updatedProduct : item
      )
    );
  };

  // ✅ DELETE PRODUCT (Admin Delete)
  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  // ✅ REDUCE STOCK AFTER ORDER
  const reduceStock = (cartItems) => {
    setProducts((prevProducts) =>
      prevProducts.map((product) => {
        const cartItem = cartItems.find((c) => c.id === product.id);
        if (cartItem) {
          return {
            ...product,
            quantity: product.quantity - cartItem.cartQuantity
          };
        }
        return product;
      })
    );
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        reduceStock
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export default ProductProvider;

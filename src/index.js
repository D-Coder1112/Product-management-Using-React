import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import AuthProvider from "./context/AuthContext";
import ProductProvider from "./context/ProductContext";
import CartProvider from "./context/CartContext";

import { Toaster } from "react-hot-toast";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <AuthProvider>
      <ProductProvider>
        <CartProvider>
          <App />
          <Toaster position="top-right" />
        </CartProvider>
      </ProductProvider>
    </AuthProvider>
  </React.StrictMode>
);

import React, { useState } from "react";
import Header from "./components/Header";
import NavButton from "./components/NavButton";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./App.css";

function App() {
  // products (initial state)
  const [products] = useState([
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Phone", price: 20000 },
    { id: 3, name: "Headphones", price: 1500 },
    { id: 4, name: "Keyboard", price: 1000 }
  ]);

  // cart state
  const [cart, setCart] = useState([]);

  // add item
  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  // remove item
  const removeFromCart = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  };

  return (
    <div className="app">
      <Header />

      <div className="nav">
        <NavButton label="Home" />
        <NavButton label="Electronics" />
        <NavButton label="Accessories" />
      </div>

      <div className="main">
        <ProductList products={products} addToCart={addToCart} />
        <Cart cart={cart} removeFromCart={removeFromCart} />
      </div>
    </div>
  );
}

export default App;
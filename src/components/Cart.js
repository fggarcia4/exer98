import React from "react";
import CartItem from "./CartItem";

function Cart({ cart, removeFromCart }) {
  return (
    <div className="cart">
      <h2>Cart ({cart.length})</h2>

      {cart.map((item, index) => (
        <CartItem
          key={index}
          item={item}
          index={index}
          removeFromCart={removeFromCart}
        />
      ))}
    </div>
  );
}

export default Cart;
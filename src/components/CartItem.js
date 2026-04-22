import React from "react";

function CartItem({ item, index, removeFromCart }) {
  return (
    <div className="cart-item">
      <span>{item.name}</span>
      <button onClick={() => removeFromCart(index)}>Delete</button>
    </div>
  );
}

export default CartItem;
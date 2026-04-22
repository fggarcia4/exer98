import React from "react";

function ProductItem({ item, addToCart }) {
  return (
    <div className="product">
      <h3>{item.name}</h3>
      <p>₱{item.price}</p>
      <button onClick={() => addToCart(item)}>Add to Cart</button>
    </div>
  );
}

export default ProductItem;
import React from "react";
import ProductItem from "./ProductItem";

function ProductList({ products, addToCart }) {
  return (
    <div className="products">
      {products.map((item) => (
        <ProductItem key={item.id} item={item} addToCart={addToCart} />
      ))}
    </div>
  );
}

export default ProductList;
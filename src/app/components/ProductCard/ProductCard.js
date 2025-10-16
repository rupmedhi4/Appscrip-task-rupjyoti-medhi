import React, { useState } from "react";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.title} className="product-image" />

        <div
          className={`heart-icon ${liked ? "liked" : ""}`}
          onClick={() => setLiked(!liked)}
        >
          ♥
        </div>
      </div>

      <div className="product-details">
        <h4 className="product-name">{product.title}</h4>
        <p className="product-price">${product.price}</p>
      </div>
    </div>
  );
};

export default ProductCard;

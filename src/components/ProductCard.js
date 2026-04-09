import React, { useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/ProductCard.css";

const StarRating = ({ rating }) => {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={star <= Math.round(rating) ? "star star--filled" : "star"}
        >
          ★
        </span>
      ))}
      <span className="rating-value">{rating}</span>
    </div>
  );
};

StarRating.propTypes = {
  rating: PropTypes.number.isRequired,
};

const ProductCard = ({ product }) => {
  const { dispatch } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!product.inStock) return;
    dispatch({ type: "ADD_ITEM", payload: product });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <div className="product-card__image-wrap">
        <img src={product.image} alt={product.name} className="product-card__img" loading="lazy" />
        {product.badge && <span className="product-card__badge">{product.badge}</span>}
        {!product.inStock && <div className="product-card__out-overlay">Out of Stock</div>}
      </div>
      <div className="product-card__body">
        <span className="product-card__category">{product.category}</span>
        <h3 className="product-card__name">{product.name}</h3>
        <StarRating rating={product.rating} />
        <span className="product-card__reviews">({product.reviews.toLocaleString()} reviews)</span>
        <div className="product-card__footer">
          <span className="product-card__price">${product.price.toFixed(2)}</span>
          <button
            className={`product-card__btn ${added ? "product-card__btn--added" : ""} ${
              !product.inStock ? "product-card__btn--disabled" : ""
            }`}
            onClick={handleAddToCart}
            disabled={!product.inStock}
          >
            {added ? "✓ Added!" : product.inStock ? "Add to Cart" : "Sold Out"}
          </button>
        </div>
      </div>
    </Link>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    rating: PropTypes.number.isRequired,
    reviews: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    badge: PropTypes.string,
    inStock: PropTypes.bool.isRequired,
  }).isRequired,
};

export default ProductCard;

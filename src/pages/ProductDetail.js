import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import products from "../data/products";
import "../styles/ProductDetail.css";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { dispatch } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState("description");

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="not-found">
        <h2>Product not found</h2>
        <Link to="/products" className="btn btn--primary">Back to Products</Link>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch({ type: "ADD_ITEM", payload: product });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const stars = Array.from({ length: 5 }, (_, i) => (
    <span key={i} className={i < Math.round(product.rating) ? "star star--filled" : "star"}>★</span>
  ));

  return (
    <main className="product-detail">
      <div className="product-detail__breadcrumb">
        <Link to="/">Home</Link> / <Link to="/products">Products</Link> / {product.name}
      </div>

      <div className="product-detail__main">
        <div className="product-detail__gallery">
          <div className="product-detail__img-wrap">
            <img src={product.image} alt={product.name} className="product-detail__img" />
            {product.badge && <span className="product-card__badge">{product.badge}</span>}
          </div>
        </div>

        <div className="product-detail__info">
          <span className="product-detail__category">{product.category}</span>
          <h1 className="product-detail__name">{product.name}</h1>

          <div className="product-detail__rating">
            <div className="stars">{stars}</div>
            <span>{product.rating} ({product.reviews.toLocaleString()} reviews)</span>
          </div>

          <div className="product-detail__price">${product.price.toFixed(2)}</div>

          <div className={`product-detail__stock ${product.inStock ? "in-stock" : "out-stock"}`}>
            {product.inStock ? "✓ In Stock" : "✗ Out of Stock"}
          </div>

          <div className="product-detail__qty">
            <label>Quantity</label>
            <div className="qty-control">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)}>+</button>
            </div>
          </div>

          <div className="product-detail__actions">
            <button
              className={`btn btn--primary btn--lg ${added ? "btn--success" : ""}`}
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              {added ? "✓ Added to Cart!" : "Add to Cart"}
            </button>
            <button className="btn btn--outline btn--lg" onClick={() => navigate("/cart")}>
              View Cart
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="product-detail__tabs">
        {["description", "specs", "reviews"].map((tab) => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? "tab-btn--active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <div className="product-detail__tab-content">
        {activeTab === "description" && (
          <p>{product.description}</p>
        )}
        {activeTab === "specs" && (
          <ul className="spec-list">
            <li><strong>Category:</strong> {product.category}</li>
            <li><strong>Rating:</strong> {product.rating} / 5</li>
            <li><strong>Reviews:</strong> {product.reviews.toLocaleString()}</li>
            <li><strong>Availability:</strong> {product.inStock ? "In Stock" : "Out of Stock"}</li>
            <li><strong>SKU:</strong> NEX-{product.id.toString().padStart(4, "0")}</li>
          </ul>
        )}
        {activeTab === "reviews" && (
          <div className="reviews-placeholder">
            <div className="review-summary">
              <span className="big-rating">{product.rating}</span>
              <div>
                <div className="stars">{stars}</div>
                <span>Based on {product.reviews.toLocaleString()} reviews</span>
              </div>
            </div>
            <p className="reviews-note">Detailed reviews coming soon.</p>
          </div>
        )}
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="related-section">
          <h2>Related Products</h2>
          <div className="related-grid">
            {related.map((p) => (
              <Link key={p.id} to={`/products/${p.id}`} className="related-card">
                <img src={p.image} alt={p.name} />
                <div>
                  <h4>{p.name}</h4>
                  <span>${p.price.toFixed(2)}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default ProductDetail;

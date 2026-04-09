import React, { useState } from "react";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import { useCart } from "../context/CartContext";
import "../styles/Cart.css";

const PROMO_CODES = { SAVE10: 0.1, NEXSTORE20: 0.2 };

const Cart = () => {
  const { items, dispatch, totalPrice } = useCart();
  const [promo, setPromo] = useState("");
  const [discount, setDiscount] = useState(0);
  const [promoMsg, setPromoMsg] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const applyPromo = () => {
    const pct = PROMO_CODES[promo.toUpperCase()];
    if (pct) {
      setDiscount(pct);
      setPromoMsg(`✓ ${(pct * 100).toFixed(0)}% discount applied!`);
    } else {
      setDiscount(0);
      setPromoMsg("✗ Invalid promo code.");
    }
  };

  const shipping = totalPrice > 50 ? 0 : 9.99;
  const discountAmt = totalPrice * discount;
  const total = totalPrice - discountAmt + shipping;

  if (orderPlaced) {
    return (
      <div className="order-success">
        <div className="order-success__icon">🎉</div>
        <h2>Order Placed!</h2>
        <p>Thank you for shopping with NexStore. Your order is being processed.</p>
        <Link to="/products" className="btn btn--primary" onClick={() => dispatch({ type: "CLEAR_CART" })}>
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <div className="cart-empty__icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/products" className="btn btn--primary">Browse Products</Link>
      </div>
    );
  }

  return (
    <main className="cart-page">
      <div className="cart-page__header">
        <h1>Shopping Cart</h1>
        <button className="cart-page__clear" onClick={() => dispatch({ type: "CLEAR_CART" })}>
          Clear All
        </button>
      </div>

      <div className="cart-page__layout">
        <div className="cart-page__items">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <aside className="cart-page__summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          {discount > 0 && (
            <div className="summary-row summary-row--discount">
              <span>Discount ({(discount * 100).toFixed(0)}%)</span>
              <span>−${discountAmt.toFixed(2)}</span>
            </div>
          )}
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="summary-row summary-row--total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <div className="promo-section">
            <label>Promo Code</label>
            <div className="promo-input">
              <input
                type="text"
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                placeholder="Enter code..."
              />
              <button onClick={applyPromo}>Apply</button>
            </div>
            {promoMsg && (
              <span className={`promo-msg ${discount > 0 ? "promo-msg--ok" : "promo-msg--err"}`}>
                {promoMsg}
              </span>
            )}
            <p className="promo-hint">Try: SAVE10 or NEXSTORE20</p>
          </div>

          <button
            className="btn btn--primary btn--full"
            onClick={() => setOrderPlaced(true)}
          >
            Place Order
          </button>
          <Link to="/products" className="btn btn--outline btn--full">Continue Shopping</Link>
        </aside>
      </div>
    </main>
  );
};

export default Cart;

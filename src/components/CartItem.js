import React from "react";
import PropTypes from "prop-types";
import { useCart } from "../context/CartContext";
import "../styles/CartItem.css";

const CartItem = ({ item }) => {
  const { dispatch } = useCart();

  const updateQty = (qty) => {
    if (qty < 1) {
      dispatch({ type: "REMOVE_ITEM", payload: item.id });
    } else {
      dispatch({ type: "UPDATE_QTY", payload: { id: item.id, quantity: qty } });
    }
  };

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item__img" />
      <div className="cart-item__info">
        <h4 className="cart-item__name">{item.name}</h4>
        <span className="cart-item__category">{item.category}</span>
        <span className="cart-item__price">${item.price.toFixed(2)}</span>
      </div>
      <div className="cart-item__controls">
        <div className="cart-item__qty">
          <button onClick={() => updateQty(item.quantity - 1)}>−</button>
          <span>{item.quantity}</span>
          <button onClick={() => updateQty(item.quantity + 1)}>+</button>
        </div>
        <span className="cart-item__subtotal">
          ${(item.price * item.quantity).toFixed(2)}
        </span>
        <button
          className="cart-item__remove"
          onClick={() => dispatch({ type: "REMOVE_ITEM", payload: item.id })}
        >
          🗑
        </button>
      </div>
    </div>
  );
};

CartItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    quantity: PropTypes.number.isRequired,
  }).isRequired,
};

export default CartItem;

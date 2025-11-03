import React from 'react';

const Cart = ({ cart, onCheckout }) => (
  <div className="container py-5">
    <h2 className="mb-4 fw-bold">Your Cart</h2>
    {cart.length === 0 ? (
      <p>Your cart is empty.</p>
    ) : (
      <div>
        <ul className="list-group mb-4">
          {cart.map((item, idx) => (
            <li className="list-group-item d-flex justify-content-between align-items-center" key={idx}>
              <span>{item.name}</span>
              <span>₹{item.price}</span>
            </li>
          ))}
        </ul>
        <button className="btn btn-success w-100" onClick={onCheckout}>Proceed to Checkout</button>
      </div>
    )}
  </div>
);

export default Cart;
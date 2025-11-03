import React from 'react';

const ProductActions = ({ product, quantity, setQuantity }) => (
  <div className="d-flex align-items-center gap-3 mb-3">
    <div className="input-group" style={{ width: 120 }}>
      <button className="btn btn-outline-secondary" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
      <input type="text" className="form-control text-center" value={quantity} readOnly />
      <button className="btn btn-outline-secondary" onClick={() => setQuantity(quantity + 1)}>+</button>
    </div>
    <button className="btn btn-primary" style={{ borderRadius: 12 }}>
      <i className="bi bi-cart-plus me-2"></i>Add to Cart
    </button>
    <button className="btn btn-outline-dark" style={{ borderRadius: 12 }}>
      Buy Now
    </button>
  </div>
);

export default ProductActions;
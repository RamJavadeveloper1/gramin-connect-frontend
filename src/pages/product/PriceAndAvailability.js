import React from 'react';

const PriceAndAvailability = ({ product }) => (
  <div className="my-3">
    <span className="fw-bold fs-3" style={{ color: '#ffb347' }}>
      ₹{product.price}
    </span>
    <span className="ms-2 text-muted">/ {product.unit}</span>
  </div>
);

export default PriceAndAvailability;
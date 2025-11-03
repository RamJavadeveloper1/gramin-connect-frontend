import React from 'react';

const ProductDetails = ({ product }) => (
  <div className="mb-4">
    <h5>About this product</h5>
    <p className="mb-2">{product.shortDescription}</p>
    <div>
      <h6>Details</h6>
      <p>{product.longDescription}</p>
    </div>
  </div>
);

export default ProductDetails;
import React from 'react';

const RelatedProductsGrid = ({ products }) => (
  <div>
    <h6>Related Products</h6>
    <div className="row g-2">
      {products && products.length > 0 ? products.map((p, idx) => (
        <div className="col-6" key={idx}>
          <div className="card p-2 text-center">
            <img src={p.image} alt={p.name} style={{ width: '100%', height: 60, objectFit: 'cover', borderRadius: 8 }} />
            <div className="fw-bold small">{p.name}</div>
            <div className="text-warning small">₹{p.price}</div>
          </div>
        </div>
      )) : <div className="text-muted small">No related products.</div>}
    </div>
  </div>
);

export default RelatedProductsGrid;
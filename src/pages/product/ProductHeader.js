import React from 'react';
import { MapPin } from 'lucide-react';

const ProductHeader = ({ product }) => (
  <div className="mb-2">
    <h2 className="fw-bold">{product.name}</h2>
    <div className="d-flex align-items-center gap-3 text-muted small">
      <span>{product.category}</span>
      <span className="d-flex align-items-center">
        <MapPin size={16} className="me-1" /> {product.location}
      </span>
      <span className="badge bg-success">{product.availability}</span>
    </div>
  </div>
);

export default ProductHeader;
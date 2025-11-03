import React from 'react';
import { Link } from 'react-router-dom';

// Default image for products without an image
const defaultImage = "https://via.placeholder.com/120?text=No+Image";

const ProductCard = ({ product }) => (
  <div className="card h-100 d-flex flex-column align-items-center p-3">
    <Link to={`/products/${product.id}`}>
      <img
        src={product.image}
        alt={product.name}
        className="mb-3"
        style={{
          width: 120,
          height: 120,
          objectFit: 'cover',
          borderRadius: '16px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
        }}
        onError={e => { e.target.onerror = null; e.target.src = defaultImage; }}
      />
    </Link>
    <h5 className="mb-1 text-center">{product.name}</h5>
    <div className="mb-2 fw-bold" style={{ color: '#ffb347' }}>₹{product.price}</div>
    <Link to={`/products/${product.id}`} className="btn btn-primary w-100 mt-auto">
      View Details
    </Link>
  </div>
);

export default ProductCard;
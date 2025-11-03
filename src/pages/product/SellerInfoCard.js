import React from 'react';
import { Star, Phone } from 'lucide-react';

const SellerInfoCard = ({ seller }) => (
  <div className="card p-3 mb-3" style={{ borderRadius: 14 }}>
    <div className="fw-bold">{seller.name}</div>
    <div className="text-muted small mb-1">{seller.location}</div>
    <div className="d-flex align-items-center gap-2 mb-1">
      <Star size={16} className="text-warning" /> {seller.rating} ({seller.reviews} reviews)
    </div>
    {seller.phone && (
      <div className="d-flex align-items-center gap-2">
        <Phone size={16} /> <span>{seller.phone}</span>
      </div>
    )}
    <a href="#" className="small mt-2 d-block">More from this seller</a>
  </div>
);

export default SellerInfoCard;
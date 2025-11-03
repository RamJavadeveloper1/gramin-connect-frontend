import React from 'react';
import { Star } from 'lucide-react';

const ReviewSection = ({ reviews }) => (
  <div className="mb-4">
    <h5>Ratings & Reviews</h5>
    {reviews.length === 0 && <div className="text-muted">No reviews yet.</div>}
    {reviews.map((r, idx) => (
      <div key={idx} className="border-bottom py-2">
        <div className="d-flex align-items-center gap-2">
          <Star size={16} className="text-warning" /> <span>{r.rating}</span>
          <span className="fw-bold ms-2">{r.user}</span>
          <span className="text-muted small ms-auto">{r.date}</span>
        </div>
        <div>{r.comment}</div>
      </div>
    ))}
  </div>
);

export default ReviewSection;
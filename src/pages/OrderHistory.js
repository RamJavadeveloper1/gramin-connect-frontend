import React from 'react';

const OrderHistory = () => (
  <div className="container py-5">
    <h2 className="fw-bold mb-4" style={{ color: '#ffb347' }}>🛒 Order History</h2>
    <p>Here you can view all your past orders.</p>
    {/* Replace with real order data */}
    <ul className="list-group">
      <li className="list-group-item">Order #1001 - 2 items - ₹599 - Delivered</li>
      <li className="list-group-item">Order #1000 - 1 item - ₹299 - Delivered</li>
    </ul>
  </div>
);

export default OrderHistory;
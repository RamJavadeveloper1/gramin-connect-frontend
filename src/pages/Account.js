import React from 'react';

const Account = () => (
  <div className="container py-5">
    <h2 className="fw-bold mb-4" style={{ color: '#ffb347' }}>👤 My Account</h2>
    <ul className="list-group mb-4" style={{ maxWidth: 400 }}>
      <li className="list-group-item"><a href="/profile">Edit Profile</a></li>
      <li className="list-group-item"><a href="/change-password">Change Password</a></li>
      <li className="list-group-item"><a href="/orders">Order History</a></li>
      <li className="list-group-item"><a href="/cart">Cart</a></li>
      <li className="list-group-item"><a href="/logout">Logout</a></li>
    </ul>
    {/* Add account details or settings here */}
  </div>
);

export default Account;
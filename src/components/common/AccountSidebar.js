import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const AccountSidebar = ({ open, onClose, isLoggedIn, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('jwtToken');
    onLogout && onLogout();
    onClose();
    navigate('/');
  };

  return (
    <div
      className="account-sidebar bg-white shadow position-fixed top-0 end-0 h-100 p-4"
      style={{
        width: 320,
        zIndex: 1050,
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.3s cubic-bezier(.4,0,.2,1)'
      }}
    >
      <button
        className="btn-close position-absolute top-0 end-0 m-3"
        aria-label="Close"
        onClick={onClose}
      />
      <div className="mt-5">
        <h4 className="fw-bold mb-4" style={{ color: '#ffb347' }}>👤 My Account</h4>
        <ul className="list-group mb-4" style={{ maxWidth: 280 }}>
          {!isLoggedIn ? (
            <>
              <li className="list-group-item border-0 ps-0">
                <Link to="/login" className="text-dark fw-semibold" onClick={onClose}>
                  <i className="bi bi-box-arrow-in-right me-2"></i>Login
                </Link>
              </li>
              <li className="list-group-item border-0 ps-0">
                <Link to="/register" className="text-dark fw-semibold" onClick={onClose}>
                  <i className="bi bi-person-plus me-2"></i>Register
                </Link>
              </li>
            </>
          ) : (
            <>
              <li className="list-group-item border-0 ps-0">
                <Link to="/profile" className="text-dark fw-semibold" onClick={onClose}>
                  <i className="bi bi-person me-2"></i>Profile
                </Link>
              </li>
              <li className="list-group-item border-0 ps-0">
                <Link to="/cart" className="text-dark fw-semibold" onClick={onClose}>
                  <i className="bi bi-cart me-2"></i>Cart
                </Link>
              </li>
              <li className="list-group-item border-0 ps-0">
                <Link to="/orders" className="text-dark fw-semibold" onClick={onClose}>
                  <i className="bi bi-bag-check me-2"></i>Order History
                </Link>
              </li>
              <li className="list-group-item border-0 ps-0">
                <button className="btn btn-link text-danger fw-semibold ps-0" onClick={handleLogout}>
                  <i className="bi bi-box-arrow-right me-2"></i>Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default AccountSidebar;
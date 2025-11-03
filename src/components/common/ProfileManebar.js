import React, { useState } from 'react';

const ProfileMenu = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="dropdown">
      <button
        className="btn btn-outline-secondary rounded-circle"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="bi bi-person"></span>
      </button>
      <ul className={`dropdown-menu dropdown-menu-end${open ? ' show' : ''}`} style={{ right: 0 }}>
        <li><a className="dropdown-item" href="/profile">Edit Profile</a></li>
        <li><a className="dropdown-item" href="/change-password">Change Password</a></li>
        <li><a className="dropdown-item" href="/orders">Order History</a></li>
        <li><a className="dropdown-item" href="/cart">Cart</a></li>
        <li><hr className="dropdown-divider" /></li>
        <li><a className="dropdown-item" href="/logout">Logout</a></li>
      </ul>
    </div>
  );
};

export default ProfileMenu;
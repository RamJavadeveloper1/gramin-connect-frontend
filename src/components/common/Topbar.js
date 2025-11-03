import React, { useState } from 'react';
import ProfileMenu from './ProfileManebar';

const Topbar = ({ onSearch }) => {
  const [search, setSearch] = useState('');
  return (
    <nav className="navbar navbar-light bg-white border-bottom px-3">
      <span className="navbar-brand mb-0 h1">☰</span>
      <form className="d-flex ms-auto me-3" onSubmit={e => { e.preventDefault(); onSearch(search); }}>
        <input
          className="form-control"
          type="search"
          placeholder="Search products/services"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </form>
      <ProfileMenu />
    </nav>
  );
};

export default Topbar;
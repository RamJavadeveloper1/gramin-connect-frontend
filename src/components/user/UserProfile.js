import React from 'react';
import { Link } from 'react-router-dom';
const Navbar = () =>
(<nav className="navbar navbar-light bg-white border-bottom px-4 mb-4">
    <Link to="/" className="navbar-brand fw-bold fs-3 text-dark">Gramin Connect</Link>
    <div>
        <Link className="mx-3 text-dark text-decoration-none" to="/products">Products</Link>
        <Link className="mx-3 text-dark text-decoration-none" to="/login">Login</Link>
        <Link className="mx-3 text-dark text-decoration-none" to="/register">Register</Link>
    </div>  </nav>);
export default Navbar;
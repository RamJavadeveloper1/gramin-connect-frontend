import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AccountSidebar from './AccountSidebar';

const Navbar = () => {
	const [search, setSearch] = useState('');
	const [accountOpen, setAccountOpen] = useState(false);
	const [isLoggedIn, setIsLoggedIn] = useState(false);
	const [open, setOpen] = useState(false); // <-- Add this line
	const navigate = useNavigate();

	useEffect(() => {
		setIsLoggedIn(!!localStorage.getItem('jwtToken'));
	}, []);

	const handleSearch = (e) => {
		e.preventDefault();
		if (search.trim()) {
			navigate(`/products?search=${encodeURIComponent(search)}`);
		}
	};

	const handleLogout = () => {
		setIsLoggedIn(false);
	};

	// Add this to close the dropdown when clicking outside
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (
				open &&
				!event.target.closest('.category-dropdown-trigger') &&
				!event.target.closest('.category-dropdown-menu')
			) {
				setOpen(false);
			}
		};
		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, [open]);

	return (
		<>
			<nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom px-4 mb-4 shadow-sm sticky-top" style={{ borderRadius: 18, zIndex: 1050 }}>
				<div className="container-fluid">
					{/* Logo */}
					<Link to="/" className="navbar-brand d-flex align-items-center fw-bold fs-3" style={{ color: '#ffb347' }}>
						<img src="https://cdn-icons-png.flaticon.com/512/3075/3075977.png" alt="logo" width={40} className="me-2" />
						Gramin Connect
					</Link>
					{/* Hamburger for mobile */}
					<button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
						<span className="navbar-toggler-icon"></span>
					</button>
					{/* Main menu */}
					<div className="collapse navbar-collapse" id="mainNav">
						<ul className="navbar-nav mx-auto mb-2 mb-lg-0">
							<li className="nav-item">
								<Link className="nav-link fw-semibold" to="/">Home</Link>
							</li>
							<li className="nav-item">
								<Link className="nav-link fw-semibold" to="/products/category/mobiles">Mobiles</Link>
							</li>
							<li className="nav-item">
								<Link className="nav-link fw-semibold" to="/products/category/laptops">Laptops</Link>
							</li>
							<li className="nav-item">
								<Link className="nav-link fw-semibold" to="/products/category/milk">Milk</Link>
							</li>
							<li className="nav-item">
								<Link className="nav-link fw-semibold" to="/products/category/cheese">Cheese</Link>
							</li>
							{/* Add more categories as needed */}
						</ul>
						{/* Search bar */}
						<form className="d-flex me-3" onSubmit={handleSearch}>
							<input
								className="form-control"
								type="search"
								placeholder="Search products"
								value={search}
								onChange={e => setSearch(e.target.value)}
								style={{ width: 180, borderRadius: 12 }}
							/>
						</form>
						{/* Icons */}
						<Link to="/wishlist" className="btn btn-outline-secondary rounded-circle me-2" title="Wishlist">
							<span className="bi bi-heart fs-5"></span>
						</Link>
						<Link
							to="#"
							className="btn btn-outline-secondary rounded-circle me-2"
							title="Account"
							onClick={e => { e.preventDefault(); setAccountOpen(true); }}
						>
							<span className="bi bi-person fs-5"></span>
						</Link>
						<Link to="/cart" className="btn btn-outline-secondary rounded-circle" title="Cart">
							<span className="bi bi-cart fs-5"></span>
						</Link>
					</div>
				</div>
			</nav>
			<AccountSidebar
				open={accountOpen}
				onClose={() => setAccountOpen(false)}
				isLoggedIn={isLoggedIn}
				onLogout={handleLogout}
			/>
			{accountOpen && (
				<div
					className="position-fixed top-0 start-0 w-100 h-100"
					style={{ background: 'rgba(0,0,0,0.2)', zIndex: 1040 }}
					onClick={() => setAccountOpen(false)}
				/>
			)}
		</>
	);
};

export default Navbar;
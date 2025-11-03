import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { name: 'Electronics', path: '/products/electronics' },
  { name: 'Hardware', path: '/products/hardware' },
  { name: 'Dairy Product', path: '/products/dairy' },
  { name: 'Vegetable', path: '/products/vegetable' },
  { name: 'Kirana', path: '/products/kirana' },
  { name: 'Sport', path: '/products/sport' },
  { name: 'Animal Miles', path: '/products/animal-miles' },
];

const Sidebar = () => (
  <div className="bg-light border-end vh-100 p-3" style={{ minWidth: 220 }}>
    <h5 className="mb-4">Menu</h5>
    <div className="mb-2">
      <strong>Products</strong>
      <ul className="list-unstyled ms-2">
        {categories.map(cat => (
          <li key={cat.name}>
            <Link to={cat.path} className="text-decoration-none">{cat.name}</Link>
          </li>
        ))}
      </ul>
    </div>
    <div>
      <strong>Services</strong>
      <ul className="list-unstyled ms-2">
        <li><Link to="/services/demo" className="text-decoration-none">Demo Service</Link></li>
        {/* Add more services as needed */}
      </ul>
    </div>
  </div>
);

export default Sidebar;
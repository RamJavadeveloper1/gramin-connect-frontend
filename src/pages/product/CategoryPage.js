import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { categories, allProducts } from '../../data/products'; // <-- Import data from data/products.js

const CategoryMenu = ({ categories }) => {
  const [openCategory, setOpenCategory] = useState(null);

  return (
    <div className="list-group">
      {categories.map((cat, idx) => (
        <div key={cat.name}>
          <button
            className="list-group-item list-group-item-action fw-bold"
            onClick={() => setOpenCategory(openCategory === idx ? null : idx)}
          >
            {cat.name}
          </button>
          {openCategory === idx && (
            <div className="ms-3">
              {cat.subcategories.map(sub => (
                <Link
                  key={sub.id}
                  className="dropdown-item px-0"
                  to={`/products/category/${sub.id}`}
                  style={{ borderRadius: 8 }}
                >
                  {sub.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

const CategoryPage = () => {
  const { subId } = useParams();
  const products = allProducts.filter(p => String(p.category) === subId);

  return (
    <div className="row">
      <div className="col-md-3">
        <CategoryMenu categories={categories} />
      </div>
      <div className="col-md-9">
        <h4>Products</h4>
        <div className="row g-3">
          {products.length > 0 ? products.map(product => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={product.id}>
              <div className="card h-100 d-flex flex-column align-items-center p-3">
                <Link to={`/products/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="mb-3"
                    style={{
                      width: 120,
                      height: 120,
                      objectFit: 'cover',
                      borderRadius: '16px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                    }}
                  />
                </Link>
                <h5 className="mb-1 text-center">{product.name}</h5>
                <div className="mb-2 fw-bold" style={{ color: '#ffb347' }}>₹{product.price}</div>
                <Link to={`/products/${product.id}`} className="btn btn-primary w-100 mt-auto">
                  View Details
                </Link>
              </div>
            </div>
          )) : <div>No products found.</div>}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
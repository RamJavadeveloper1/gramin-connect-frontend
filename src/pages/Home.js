import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { categories, allProducts } from '../data/products';
import ProductCard from '../components/product/ProductCard';

// Hero banner images (replace with your own if needed)
const heroImages = [
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
];

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Show all products for selected category (by parent id)
  if (selectedCategory) {
    const products = allProducts.filter(p => p.parent === selectedCategory);
    return (
      <div className="container py-4">
        <button className="btn btn-link mb-3" onClick={() => setSelectedCategory(null)}>
          &larr; Back to All Categories
        </button>
        <h2 className="fw-bold mb-4">{categories.find(c => c.id === selectedCategory)?.name} Products</h2>
        <div className="row g-3">
          {products.map(product => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Mock logic for product sections
  const newArrivals = allProducts.slice(0, 10);
  const bestSellers = allProducts.slice(10, 20);
  const trending = allProducts.slice(20, 30);

  // Show all categories, each with 10 products in a horizontal scroll
  return (
    <div className="container py-4">
      {/* Hero Banner */}
      <div className="mb-5">
        <div className="position-relative" style={{ borderRadius: 24, overflow: 'hidden', height: 320 }}>
          <img
            src={heroImages[0]}
            alt="Hero Banner"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          {/* Optional overlay text/buttons */}
          <div className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center" style={{ color: '#fff', background: 'rgba(0,0,0,0.18)' }}>
            <h1 className="fw-bold display-4 mb-2" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>Welcome to Gramin Connect</h1>
            <p className="lead mb-4" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>Shop the best products from rural India</p>
            <button className="btn btn-primary px-4 py-2 fs-5">Shop Now</button>
          </div>
        </div>
      </div>

      {/* Related Images/Videos Row */}
      <div className="mb-5">
        <div className="d-flex justify-content-between align-items-center" style={{ gap: 16 }}>
          {/* Example images/videos, all same height */}
          <img
            src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80"
            alt="Related 1"
            style={{ width: '24%', height: 120, objectFit: 'cover', borderRadius: 16 }}
          />
          <img
            src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80"
            alt="Related 2"
            style={{ width: '24%', height: 120, objectFit: 'cover', borderRadius: 16 }}
          />
          {/* Example video */}
          <video
            src="https://www.w3schools.com/html/mov_bbb.mp4"
            style={{ width: '24%', height: 120, objectFit: 'cover', borderRadius: 16 }}
            controls
            poster="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80"
          />
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80"
            alt="Related 3"
            style={{ width: '24%', height: 120, objectFit: 'cover', borderRadius: 16 }}
          />
        </div>
      </div>

      {/* Category Tiles */}
      <div className="mb-5">
        <h3 className="fw-bold mb-3">Shop by Category</h3>
        <div className="row g-3">
          {categories.map(cat => (
            <div className="col-6 col-md-3" key={cat.id}>
              <div
                className="card p-4 text-center shadow-sm"
                style={{ cursor: 'pointer', borderRadius: 18, minHeight: 120, background: '#fff7e6', border: '1px solid #ffe0b2' }}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <div className="fw-bold fs-5 mb-2" style={{ color: 'var(--primary)' }}>{cat.name}</div>
                {/* You can add a category image/icon here if you want */}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Promotional Banners */}
      <div className="mb-5">
        <div className="row g-3">
          <div className="col-12 col-md-6">
            <div className="card p-4 shadow-sm" style={{ background: '#e3fcec', border: '1px solid #b2f2e5', borderRadius: 18 }}>
              <h5 className="fw-bold mb-2" style={{ color: '#1abc9c' }}>Special Offer!</h5>
              <p className="mb-2">Get 20% off on your first order. Use code <b>WELCOME20</b></p>
              <button className="btn btn-primary">Shop Now</button>
            </div>
          </div>
          <div className="col-12 col-md-6">
            <div className="card p-4 shadow-sm" style={{ background: '#fffbe6', border: '1px solid #ffe58f', borderRadius: 18 }}>
              <h5 className="fw-bold mb-2" style={{ color: '#faad14' }}>Sustainable Choices</h5>
              <p className="mb-2">Discover eco-friendly products from rural India.</p>
              <button className="btn btn-outline-primary">Explore</button>
            </div>
          </div>
        </div>
      </div>

      {/* Product Carousels */}
      <div className="mb-5">
        <h3 className="fw-bold mb-3">New Arrivals</h3>
        <div className="d-flex overflow-auto" style={{ gap: 16 }}>
          {newArrivals.map(product => (
            <div key={product.id} style={{ minWidth: 220, maxWidth: 220, borderRadius: 16, marginRight: 8 }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
      <div className="mb-5">
        <h3 className="fw-bold mb-3">Best Sellers</h3>
        <div className="d-flex overflow-auto" style={{ gap: 16 }}>
          {bestSellers.map(product => (
            <div key={product.id} style={{ minWidth: 220, maxWidth: 220, borderRadius: 16, marginRight: 8 }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
      <div className="mb-5">
        <h3 className="fw-bold mb-3">Trending</h3>
        <div className="d-flex overflow-auto" style={{ gap: 16 }}>
          {trending.map(product => (
            <div key={product.id} style={{ minWidth: 220, maxWidth: 220, borderRadius: 16, marginRight: 8 }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>

      {/* Category Carousels */}
      {categories.map(cat => {
        const products = allProducts.filter(p => p.parent === cat.id).slice(0, 10);
        return (
          <div key={cat.id} className="mb-5">
            <div className="d-flex align-items-center mb-2">
              <h4
                className="fw-bold mb-0 me-3"
                style={{ cursor: 'pointer', color: '#ffb347' }}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.name}
              </h4>
              <button
                className="btn btn-link p-0"
                onClick={() => setSelectedCategory(cat.id)}
                style={{ fontSize: 16 }}
              >
                View All &rarr;
              </button>
            </div>
            <div className="d-flex overflow-auto" style={{ gap: 16 }}>
              {products.map(product => (
                <div
                  key={product.id}
                  style={{
                    minWidth: 220,
                    maxWidth: 220,
                    borderRadius: 16,
                    marginRight: 8
                  }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Home;

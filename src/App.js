import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import ProductPage from './pages/product/ProductPage';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Deals from './pages/Deals';
import WhatsNew from './pages/WhatsNew';
import Delivery from './pages/Delivery';
import Account from './pages/Account';
import OrderHistory from './pages/OrderHistory';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import CategoryPage from './pages/product/CategoryPage';

const App = () => {
  const [cart, setCart] = useState([]);

  const handleAddToCart = product => setCart([...cart, product]);
  const handleCheckout = () => alert('Order placed!');
  const handlePayment = () => alert('Payment successful!');

  return (
    <Router>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/products/:id"
            element={<ProductPage />}
          />
          <Route
            path="/cart"
            element={<Cart cart={cart} onCheckout={handleCheckout} />}
          />
          <Route
            path="/checkout"
            element={<Checkout onPayment={handlePayment} />}
          />
          <Route path="/deals" element={<Deals />} />
          <Route path="/whats-new" element={<WhatsNew />} />
          <Route path="/delivery" element={<Delivery />} />
          <Route path="/account" element={<Account />} />
          <Route path="/orders" element={<OrderHistory />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/products/category/:subId" element={<CategoryPage />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
};

export default App;

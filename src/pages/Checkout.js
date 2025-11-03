import React, { useState } from 'react';

const Checkout = ({ onPayment }) => {
  const [form, setForm] = useState({ name: '', address: '', payment: '' });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    onPayment(form);
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4 fw-bold">Checkout</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <input name="name" className="form-control" placeholder="Full Name" value={form.name} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <input name="address" className="form-control" placeholder="Address" value={form.address} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <input name="payment" className="form-control" placeholder="Payment Details" value={form.payment} onChange={handleChange} required />
        </div>
        <button className="btn btn-primary w-100" type="submit">Pay Now</button>
      </form>
    </div>
  );
};

export default Checkout;
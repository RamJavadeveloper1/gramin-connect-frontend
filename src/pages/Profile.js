import React, { useState } from 'react';

const Profile = () => {
  // Replace with real user data from API or context
  const [form, setForm] = useState({
    fullName: 'Your Name',
    email: 'your@email.com',
    phone: '1234567890',
    address: 'Your Address'
  });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    // TODO: Call API to update profile
    alert('Profile updated!');
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4 fw-bold">Edit Profile</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: 500 }}>
        <div className="mb-3">
          <label className="form-label">Full Name:</label>
          <input name="fullName" className="form-control" value={form.fullName} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Email:</label>
          <input name="email" type="email" className="form-control" value={form.email} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Phone:</label>
          <input name="phone" className="form-control" value={form.phone} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Address:</label>
          <input name="address" className="form-control" value={form.address} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn btn-primary">Save Changes</button>
      </form>
    </div>
  );
};

export default Profile;
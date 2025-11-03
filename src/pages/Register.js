import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const [form, setForm] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    role: 'USER'
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      // If your backend requires a token for registration, get it from localStorage
      const token = localStorage.getItem('jwtToken');
      const response = await axios.post(
        'http://localhost:8080/api/users/register',
        form,
        {
          headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` })
          }
        }
      );
      if (response.data) {
        navigate('/login');
      }
    } catch (err) {
      setError('Registration failed. Please try again.');
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-sm p-4">
            <h2 className="mb-4 text-center">Register</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Full Name:</label>
                <input name="fullName" className="form-control" value={form.fullName} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Username:</label>
                <input name="username" className="form-control" value={form.username} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Email:</label>
                <input name="email" type="email" className="form-control" value={form.email} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Password:</label>
                <input name="password" type="password" className="form-control" value={form.password} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Phone:</label>
                <input name="phone" className="form-control" value={form.phone} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Address:</label>
                <input name="address" className="form-control" value={form.address} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Role:</label>
                <select name="role" className="form-select" value={form.role} onChange={handleChange}>
                  <option value="USER">User</option>
                  <option value="SERVICE_PROVIDER">Service Provider</option>
                  <option value="ADMIN">Admin</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary w-100">Register</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

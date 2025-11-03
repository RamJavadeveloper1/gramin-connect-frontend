import axios from 'axios';

// Login: No JWT token needed
const login = async (credentials) => {
  const response = await axios.post('http://localhost:8080/api/auth/login', credentials, {
    headers: { 'Content-Type': 'application/json' }
  });
  return response.data;
};

// Register: No JWT token needed
const register = async (userData) => {
  const response = await axios.post('http://localhost:8080/api/users/register', userData, {
    headers: { 'Content-Type': 'application/json' }
  });
  return response.data;
};

export default { login, register };
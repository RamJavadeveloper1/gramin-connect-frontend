import API from './api';

const getAllProducts = async () => {
  const response = await API.get('/products');
  return response.data;
};

export default { getAllProducts };
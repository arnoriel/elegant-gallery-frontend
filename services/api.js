import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
});

export const fetchImages = async () => {
  const response = await api.get('/api/images');
  return response.data;
};
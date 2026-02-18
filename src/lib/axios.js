import axios from 'axios';

// Create axios instance for localhost:5000
const api = axios.create({
  baseURL: 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;


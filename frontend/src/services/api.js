import axios from 'axios';

// The backend server will be running on port 5001.
// In a real production app, this would be a proper domain name from an environment variable.
const API_URL = 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/*
  This is an interceptor that will add the JWT token to the
  authorization header for every request that goes out.
  This is crucial for accessing protected backend routes.
*/
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token'); // We'll store the token in localStorage after login
    if (token) {
      config.headers['x-auth-token'] = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;

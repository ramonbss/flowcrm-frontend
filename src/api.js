import axios from 'axios';

// Create an Axios instance with standard configuration
const api = axios.create({
    // Pointing to our Django backend API
    baseURL: 'http://localhost:8000/api/',
    headers: {
        'Content-Type': 'application/json',
    },
});

export default api;

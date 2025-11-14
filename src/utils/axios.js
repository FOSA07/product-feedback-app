// Axios configuration for API requests
// Uncomment and install axios when ready: npm install axios

/*
import axios from 'axios';

// Create axios instance with default config
const axiosInstance = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3000/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    }
});

// Request interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        // Add auth token if available
        const token = localStorage.getItem('authToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor
axiosInstance.interceptors.response.use(
    (response) => {
        return response.data;
    },
    (error) => {
        // Handle errors globally
        if (error.response) {
            // Server responded with error
            console.error('API Error:', error.response.data);
            return Promise.reject(error.response.data);
        } else if (error.request) {
            // Request made but no response
            console.error('Network Error:', error.request);
            return Promise.reject({ message: 'Network error. Please check your connection.' });
        } else {
            // Something else happened
            console.error('Error:', error.message);
            return Promise.reject({ message: error.message });
        }
    }
);

export default axiosInstance;
*/

// Example usage in components:
/*
import axiosInstance from '../utils/axios';

// POST request
const submitFeedback = async (data) => {
    try {
        const response = await axiosInstance.post('/feedback', data);
        return response;
    } catch (error) {
        throw error;
    }
};

// GET request
const getFeedback = async () => {
    try {
        const response = await axiosInstance.get('/feedback');
        return response;
    } catch (error) {
        throw error;
    }
};
*/


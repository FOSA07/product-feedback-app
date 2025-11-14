import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: 'https://product-feedback-g3su.onrender.com/api-v1/',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

axiosInstance.interceptors.request.use(
    (config) => {
        const isAuthEndpoint = config.url?.includes('/login') || config.url?.includes('/signup');

        if (!isAuthEndpoint) {
            const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjI0YTU5OWY2LTAxZjYtNGMyZi1iOWJhLTZjNDdmZGVkMzlhYiIsImVtYWlsIjoiYXNodG9uLmJyYWt1c0Bob3RtYWlsLmNvbSIsImlhdCI6MTc2MzExNzQxN30.n2FHIpi4LEkKgvPeO2BaKVERS1e49LVFDSBFfmN3qcQ';
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('API Error:', {
            url: error.config?.url,
            method: error.config?.method,
            status: error.response?.status,
            message: error.response?.data?.message || error.message,
            fullUrl: error.config?.baseURL + error.config?.url
        });

        if (error.response?.status === 401) {
            console.error('Unauthorized access - token may be invalid');
        }

        if (error.response?.status === 404) {
            console.error('Endpoint not found. Please check the API endpoint.');
        }

        return Promise.reject(error);
    }
);

export default axiosInstance;
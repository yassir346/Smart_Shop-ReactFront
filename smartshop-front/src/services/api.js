import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const message = error.response?.data?.message || "Une erreur est survenue";
        alert(message); // Simple error handling for now
        return Promise.reject(error);
    }
);

export default api;
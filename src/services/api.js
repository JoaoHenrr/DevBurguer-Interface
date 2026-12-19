import axios from 'axios';

export const api = axios.create({
    baseURL: 'https://devburguer-ydcs.onrender.com',
});

api.interceptors.request.use((config) => {
    const userData = localStorage.getItem('devburguer:userData');

    if (userData) {
        try {
            const { token } = JSON.parse(userData);

            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        } catch (error) {
            localStorage.removeItem('devburguer:userData');
        }
    }

    return config;
});
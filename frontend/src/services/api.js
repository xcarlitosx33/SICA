
import axios from "axios";
import { obtenerToken } from "./authService";

const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api/",
    headers: {
        "Content-Type": "application/json",
    },
});

// Adjuntar automáticamente el JWT a cada petición.
api.interceptors.request.use(
    (config) => {
        const token = obtenerToken();

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

export default api;

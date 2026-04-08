import axios from "axios";

export const axiosInstance = axios.create({
    baseURL: "http://localhost:5000", // ✅ important
});

// ✅ ALWAYS attach latest token
axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);
import axios from "axios";

const api = axios.create({
    baseURL: "https://vaultmind-backend-production-df28.up.railway.app/"
   
});

api.interceptors.request.use(
    (config) => {
          const publicRoutes = ["/user/login", "/user/register"];
          if (!publicRoutes.includes(config.url)) {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;

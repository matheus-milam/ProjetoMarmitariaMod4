import axios from "axios";
import { toast } from "react-toastify";




export const api = axios.create({
    baseURL: "/api"
});

api.interceptors.request.use(
    function (config) {
        const token = localStorage.getItem("token")
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config;
    },
    function (error) {
        return Promise.reject(error);
    }
)


api.interceptors.response.use(
    function (response) {
        return response;
    },
    function (error) {
        const message = error.response?.data?.erro ?? "Não foi possível falar com o servidor"
        toast.error(message, { theme: "dark" })

        
        if (error.response?.status === 401 && error.config?.url !== "/login") {
            localStorage.removeItem("token")
            localStorage.removeItem("usuario")
            window.location.href = "/login"
        }

        return Promise.reject(error);
    }
)

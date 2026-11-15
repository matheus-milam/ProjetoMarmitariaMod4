import axios from "axios";
import { toast } from "react-toastify";



// Em produção o Nginx repassa /api para o backend (rede interna do Docker)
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

// A API sempre responde erros no formato { erro: "mensagem" }
api.interceptors.response.use(
    function (response) {
        return response;
    },
    function (error) {
        const mensagem = error.response?.data?.erro ?? "Não foi possível falar com o servidor"
        toast.error(mensagem, { theme: "dark" })

        // Token vencido ou inválido: volta para o login (o próprio login não conta)
        if (error.response?.status === 401 && error.config?.url !== "/login") {
            localStorage.removeItem("token")
            localStorage.removeItem("usuario")
            window.location.href = "/login"
        }

        return Promise.reject(error);
    }
)

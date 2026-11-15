import { Bounce, toast } from "react-toastify";

export function mostrarSucesso(mensagem: string) {
    toast.success(mensagem, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: false,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
    });
}

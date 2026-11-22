import { useState, type SubmitEvent } from "react"
import { api } from "../api/axios";
import { Link, useNavigate } from "react-router-dom";
import z from "zod";

const schema = z.object({
    email: z.email("E-mail inválido"),
    senha: z.string().nonempty("Informe a senha"),
});

export function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState<Record<string, string[]>>({})
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate()

    async function onFormSubmit(event: SubmitEvent) {
        event.preventDefault();

        const result = schema.safeParse({ email: email.trim(), senha: password });

        if (!result.success) {
            setErrors(z.flattenError(result.error).fieldErrors)
            return;
        }

        setErrors({})
        setLoading(true)

        try {
            const response = await api.post("/login", result.data)

            localStorage.setItem("token", response.data.token)
            localStorage.setItem("usuario", JSON.stringify(response.data.usuario))
            navigate("/")
        } catch {
            // a mensagem de erro já aparece no toast (api/axios.ts)
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <h1 className="page-title">Login</h1>
            <form
                onSubmit={onFormSubmit}
                className="form-box"
            >
                <div className="field">
                    <label>E-mail</label>
                    <input
                        value={email}
                        onChange={(ev) => setEmail(ev.target.value)}
                        type="text"
                    />
                    {errors.email && <span className="field-error">{errors.email.join(", ")}</span>}
                </div>

                <div className="field">
                    <label>Senha</label>
                    <input
                        value={password}
                        onChange={(ev) => setPassword(ev.target.value)}
                        type="password"
                    />
                    {errors.senha && <span className="field-error">{errors.senha.join(", ")}</span>}
                </div>

                <div className="form-actions">
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                    >Entrar</button>
                </div>

                <p className="form-link">
                    Ainda não tem conta? <Link to="/cadastro">Cadastre-se</Link>
                </p>
            </form>
        </>
    )
}

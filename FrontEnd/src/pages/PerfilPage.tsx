import { useEffect, useState, type SubmitEvent } from "react"
import { api } from "../api/axios";
import { Header } from "../componentes/Header";
import { useNavigate } from "react-router-dom";
import z from "zod";
import { isValidCpf, getPasswordErrors } from "../utils/validacoes";
import { onlyNumbers } from "../utils/formatar";
import { showSuccess } from "../utils/notificacao";
import type { Usuario } from "../types/usuario";

type Perfil = {
    nome: string;
    cpf: string;
    senha: string;
}

const schema = z.object({
    nome: z
        .string()
        .trim()
        .nonempty("Campo não pode estar vazio")
        .min(3, "Mínimo de 3 caracteres"),
    cpf: z.string().refine(isValidCpf, "CPF inválido"),
    senha: z.string().refine(
        (password) => getPasswordErrors(password).length === 0,
        "A senha precisa ter no mínimo 8 caracteres, letra maiúscula, minúscula, número e caractere especial"
    ),
});

export function PerfilPage() {
    const [user, setUser] = useState<Usuario | null>(null)
    const [form, setForm] = useState<Perfil>({ nome: "", cpf: "", senha: "" });
    const [errors, setErrors] = useState<Record<string, string[]>>({})
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate()

    async function onFormSubmit(event: SubmitEvent) {
        event.preventDefault();

        if (!user) return;

        const result = schema.safeParse(form);

        if (!result.success) {
            setErrors(z.flattenError(result.error).fieldErrors)
            return;
        }

        setErrors({})
        setLoading(true)

        try {
            // o e-mail não pode ser alterado, mas a API exige o mesmo valor
            const response = await api.put(`/usuarios/${user.id}`, {
                nome: result.data.nome,
                email: user.email,
                cpf: onlyNumbers(result.data.cpf),
                senha: result.data.senha
            })

            localStorage.setItem("usuario", JSON.stringify(response.data))
            setForm({ ...form, senha: "" })
            showSuccess("Dados atualizados com sucesso")
        } catch {
            // a mensagem de erro já aparece no toast (api/axios.ts)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        const token = localStorage.getItem("token")
        const storedUser = localStorage.getItem("usuario")
        if (!token || !storedUser) {
            navigate("/login")
            return;
        }

        const userData: Usuario = JSON.parse(storedUser)
        setUser(userData)
        setForm({ nome: userData.nome, cpf: userData.cpf, senha: "" })
    }, [])

    return (
        <>
            <Header />

            <h1 className="page-title">Meu perfil</h1>
            <form onSubmit={onFormSubmit} className="form-box">
                <div className="field">
                    <label>E-mail (não pode ser alterado)</label>
                    <input type="text" value={user?.email ?? ""} disabled />
                </div>

                <div className="field">
                    <label>Nome</label>
                    <input
                        type="text"
                        value={form.nome}
                        onChange={(ev) => setForm({ ...form, nome: ev.target.value })}
                    />
                    {errors.nome && <span className="field-error">{errors.nome.join(", ")}</span>}
                </div>

                <div className="field">
                    <label>CPF</label>
                    <input
                        type="text"
                        value={form.cpf}
                        onChange={(ev) => setForm({ ...form, cpf: ev.target.value })}
                    />
                    {errors.cpf && <span className="field-error">{errors.cpf.join(", ")}</span>}
                </div>

                <div className="field">
                    <label>Senha (informe a atual ou uma nova)</label>
                    <input
                        type="password"
                        value={form.senha}
                        onChange={(ev) => setForm({ ...form, senha: ev.target.value })}
                    />
                    {errors.senha && <span className="field-error">{errors.senha.join(", ")}</span>}
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        Salvar
                    </button>
                </div>
            </form>
        </>
    )
}

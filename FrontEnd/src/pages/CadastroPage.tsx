import { useState, type SubmitEvent } from "react"
import { api } from "../api/axios";
import { Link, useNavigate } from "react-router-dom";
import z from "zod";
import { isValidCpf, getPasswordErrors } from "../utils/validacoes";
import { onlyNumbers } from "../utils/formatar";
import { showSuccess } from "../utils/notificacao";

type Cadastro = {
    nome: string;
    email: string;
    cpf: string;
    senha: string;
    confirmarSenha: string;
}

const schema = z.object({
    nome: z
        .string()
        .trim()
        .nonempty("Campo não pode estar vazio")
        .min(3, "Mínimo de 3 caracteres"),
    email: z.email("E-mail inválido"),
    cpf: z.string().refine(isValidCpf, "CPF inválido"),
    senha: z.string().refine(
        (password) => getPasswordErrors(password).length === 0,
        "A senha precisa ter no mínimo 8 caracteres, letra maiúscula, minúscula, número e caractere especial"
    ),
    confirmarSenha: z.string(),
}).refine((data) => data.senha === data.confirmarSenha, {
    message: "As senhas não conferem",
    path: ["confirmarSenha"],
});

export function CadastroPage() {
    const [form, setForm] = useState<Cadastro>({
        nome: "",
        email: "",
        cpf: "",
        senha: "",
        confirmarSenha: ""
    });
    const [errors, setErrors] = useState<Record<string, string[]>>({})
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate()

    async function onFormSubmit(event: SubmitEvent) {
        event.preventDefault();

        const result = schema.safeParse(form);

        if (!result.success) {
            setErrors(z.flattenError(result.error).fieldErrors)
            return;
        }

        setErrors({})
        setLoading(true)

        try {
            await api.post("/usuarios", {
                nome: result.data.nome,
                email: result.data.email,
                cpf: onlyNumbers(result.data.cpf),
                senha: result.data.senha
            })

            showSuccess("Cadastro realizado com sucesso")
            navigate("/login")
        } catch {
            // a mensagem de erro já aparece no toast (api/axios.ts)
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <h1 className="page-title">Cadastro</h1>
            <form onSubmit={onFormSubmit} className="form-box">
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
                    <label>E-mail</label>
                    <input
                        type="text"
                        value={form.email}
                        onChange={(ev) => setForm({ ...form, email: ev.target.value })}
                    />
                    {errors.email && <span className="field-error">{errors.email.join(", ")}</span>}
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
                    <label>Senha</label>
                    <input
                        type="password"
                        value={form.senha}
                        onChange={(ev) => setForm({ ...form, senha: ev.target.value })}
                    />
                    {errors.senha && <span className="field-error">{errors.senha.join(", ")}</span>}
                </div>

                <div className="field">
                    <label>Confirmar senha</label>
                    <input
                        type="password"
                        value={form.confirmarSenha}
                        onChange={(ev) => setForm({ ...form, confirmarSenha: ev.target.value })}
                    />
                    {errors.confirmarSenha && <span className="field-error">{errors.confirmarSenha.join(", ")}</span>}
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        Cadastrar
                    </button>
                </div>

                <p className="form-link">
                    Já tem conta? <Link to="/login">Entrar</Link>
                </p>
            </form>
        </>
    )
}

import { useEffect, useState, type SubmitEvent } from "react";
import { api } from "../api/axios";
import { Header } from "../componentes/Header";
import z from "zod";
import { useNavigate, useParams } from "react-router-dom";
import { mostrarSucesso } from "../utils/notificacao";
import type { Categoria } from "../types/categoria";

type FormCategoria = {
    nome: string;
    descricao: string;
}

const schema = z.object({
    nome: z
        .string()
        .trim()
        .nonempty("Campo não pode estar vazio")
        .min(3, "Mínimo de 3 caracteres")
        .max(100, "Máximo de 100 caracteres"),
    descricao: z
        .string()
        .trim()
        .nonempty("Campo não pode estar vazio")
        .min(3, "Mínimo de 3 caracteres")
        .max(255, "Máximo de 255 caracteres"),
});

export function CategoriaFormPage() {
    const { id } = useParams();
    const [form, setForm] = useState<FormCategoria>({
        nome: "",
        descricao: ""
    });
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<Record<string, string[]>>({})

    const navigate = useNavigate();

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
            if (id) {
                await api.put(`/categorias/${id}`, result.data)
                mostrarSucesso("Categoria editada com sucesso")
            } else {
                await api.post("/categorias", result.data)
                mostrarSucesso("Categoria cadastrada com sucesso")
            }

            navigate("/categorias")
        } catch {
            // a mensagem de erro já aparece no toast (api/axios.ts)
        } finally {
            setLoading(false);
        }
    }

    async function loadCategoria() {
        if (!id) return;

        const response = await api.get<Categoria>(`/categorias/${id}`)

        setForm({
            nome: response.data.nome,
            descricao: response.data.descricao
        })
    }

    useEffect(() => {
        const token = localStorage.getItem("token")
        if (!token) {
            navigate("/login")
            return;
        }

        loadCategoria()
    }, [])

    return (
        <>
            <Header />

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
                    <label>Descrição</label>
                    <input
                        type="text"
                        value={form.descricao}
                        onChange={(ev) => setForm({ ...form, descricao: ev.target.value })}
                    />
                    {errors.descricao && <span className="field-error">{errors.descricao.join(", ")}</span>}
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

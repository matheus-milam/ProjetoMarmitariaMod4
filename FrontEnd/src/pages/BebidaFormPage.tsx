import { useEffect, useState, type SubmitEvent } from "react";
import { api } from "../api/axios";
import { Header } from "../componentes/Header";
import z from "zod";
import { useNavigate, useParams } from "react-router-dom";
import { mostrarSucesso } from "../utils/notificacao";
import type { Bebida } from "../types/bebida";
import type { Categoria } from "../types/categoria";
import type { Pagina } from "../types/pagina";

type FormBebida = {
    nome: string;
    preco: string;
    volumeMl: string;
    categoriaId: string;
}

const schema = z.object({
    nome: z
        .string()
        .trim()
        .nonempty("Campo não pode estar vazio")
        .min(3, "Mínimo de 3 caracteres")
        .max(100, "Máximo de 100 caracteres"),
    preco: z.string().refine((valor) => Number(valor) > 0, "Informe um preço maior que zero"),
    volumeMl: z.string().refine(
        (valor) => Number.isInteger(Number(valor)) && Number(valor) > 0,
        "Informe um volume inteiro em ml maior que zero"
    ),
    categoriaId: z.string().nonempty("Selecione uma categoria"),
});

export function BebidaFormPage() {
    const { id } = useParams();
    const [form, setForm] = useState<FormBebida>({
        nome: "",
        preco: "",
        volumeMl: "",
        categoriaId: ""
    });
    const [categorias, setCategorias] = useState<Categoria[]>([])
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

        const body = {
            nome: result.data.nome,
            preco: Number(result.data.preco),
            volumeMl: Number(result.data.volumeMl),
            categoriaId: Number(result.data.categoriaId)
        }

        try {
            if (id) {
                await api.put(`/bebidas/${id}`, body)
                mostrarSucesso("Bebida editada com sucesso")
            } else {
                await api.post("/bebidas", body)
                mostrarSucesso("Bebida cadastrada com sucesso")
            }

            navigate("/bebidas")
        } catch {
            // a mensagem de erro já aparece no toast (api/axios.ts)
        } finally {
            setLoading(false);
        }
    }

    async function loadCategorias() {
        const response = await api.get<Pagina<Categoria>>("/categorias?limite=100")
        setCategorias(response.data.dados)
    }

    async function loadBebida() {
        if (!id) return;

        const response = await api.get<Bebida>(`/bebidas/${id}`)
        const bebida = response.data;

        setForm({
            nome: bebida.nome,
            preco: String(bebida.preco),
            volumeMl: String(bebida.volumeMl),
            categoriaId: String(bebida.categoriaId)
        })
    }

    useEffect(() => {
        const token = localStorage.getItem("token")
        if (!token) {
            navigate("/login")
            return;
        }

        loadCategorias()
        loadBebida()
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
                    <label>Preço (R$)</label>
                    <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={form.preco}
                        onChange={(ev) => setForm({ ...form, preco: ev.target.value })}
                    />
                    {errors.preco && <span className="field-error">{errors.preco.join(", ")}</span>}
                </div>

                <div className="field">
                    <label>Volume (ml)</label>
                    <input
                        type="number"
                        step="1"
                        min="0"
                        value={form.volumeMl}
                        onChange={(ev) => setForm({ ...form, volumeMl: ev.target.value })}
                    />
                    {errors.volumeMl && <span className="field-error">{errors.volumeMl.join(", ")}</span>}
                </div>

                <div className="field">
                    <label>Categoria</label>
                    <select
                        value={form.categoriaId}
                        onChange={(ev) => setForm({ ...form, categoriaId: ev.target.value })}
                    >
                        <option value="">Selecione...</option>
                        {
                            categorias.map((categoria) => (
                                <option key={categoria.id} value={categoria.id}>
                                    {categoria.nome}
                                </option>
                            ))
                        }
                    </select>
                    {errors.categoriaId && <span className="field-error">{errors.categoriaId.join(", ")}</span>}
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

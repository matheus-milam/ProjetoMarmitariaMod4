import { useEffect, useState, type SubmitEvent } from "react";
import { api } from "../api/axios";
import { Header } from "../componentes/Header";
import z from "zod";
import { useNavigate, useParams } from "react-router-dom";
import { mostrarSucesso } from "../utils/notificacao";
import type { Marmita } from "../types/marmita";
import type { Categoria } from "../types/categoria";
import type { Pagina } from "../types/pagina";

type FormMarmita = {
    nome: string;
    descricao: string;
    preco: string;
    categoriaId: string;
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
    preco: z.string().refine((valor) => Number(valor) > 0, "Informe um preço maior que zero"),
    categoriaId: z.string().nonempty("Selecione uma categoria"),
});

export function MarmitaFormPage() {
    const { id } = useParams();
    const [form, setForm] = useState<FormMarmita>({
        nome: "",
        descricao: "",
        preco: "",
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
            descricao: result.data.descricao,
            preco: Number(result.data.preco),
            categoriaId: Number(result.data.categoriaId)
        }

        try {
            if (id) {
                await api.put(`/marmitas/${id}`, body)
                mostrarSucesso("Marmita editada com sucesso")
            } else {
                await api.post("/marmitas", body)
                mostrarSucesso("Marmita cadastrada com sucesso")
            }

            navigate("/")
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

    async function loadMarmita() {
        if (!id) return;

        const response = await api.get<Marmita>(`/marmitas/${id}`)
        const marmita = response.data;

        setForm({
            nome: marmita.nome,
            descricao: marmita.descricao,
            preco: String(marmita.preco),
            categoriaId: String(marmita.categoriaId)
        })
    }

    useEffect(() => {
        const token = localStorage.getItem("token")
        if (!token) {
            navigate("/login")
            return;
        }

        loadCategorias()
        loadMarmita()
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

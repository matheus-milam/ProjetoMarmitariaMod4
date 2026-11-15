import { useEffect, useState, type SubmitEvent } from "react";
import { api } from "../api/axios";
import { Header } from "../componentes/Header";
import z from "zod";
import { useNavigate, useParams } from "react-router-dom";
import { mostrarSucesso } from "../utils/notificacao";
import { formatarPreco } from "../utils/formatar";
import type { Pedido } from "../types/pedido";
import type { Marmita } from "../types/marmita";
import type { Bebida } from "../types/bebida";
import type { Pagina } from "../types/pagina";

const STATUS = ["PENDENTE", "EM_PREPARO", "ENTREGUE", "CANCELADO"]

type FormPedido = {
    marmitaId: string;
    bebidaId: string;
    quantidade: string;
    status: string;
}

const schema = z.object({
    marmitaId: z.string().nonempty("Selecione uma marmita"),
    bebidaId: z.string(),
    quantidade: z.string().refine(
        (valor) => Number.isInteger(Number(valor)) && Number(valor) >= 1 && Number(valor) <= 50,
        "A quantidade deve ser um número inteiro entre 1 e 50"
    ),
    status: z.string().nonempty("Selecione o status"),
});

export function PedidoFormPage() {
    const { id } = useParams();
    const [form, setForm] = useState<FormPedido>({
        marmitaId: "",
        bebidaId: "",
        quantidade: "1",
        status: "PENDENTE"
    });
    const [marmitas, setMarmitas] = useState<Marmita[]>([])
    const [bebidas, setBebidas] = useState<Bebida[]>([])
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<Record<string, string[]>>({})

    const navigate = useNavigate();

    // Só uma prévia: quem calcula o total de verdade é a API
    function calcularPrevia(): number {
        const marmita = marmitas.find((item) => item.id === Number(form.marmitaId))
        const bebida = bebidas.find((item) => item.id === Number(form.bebidaId))
        const quantidade = Number(form.quantidade) || 0

        return ((marmita?.preco ?? 0) + (bebida?.preco ?? 0)) * quantidade
    }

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
            marmitaId: Number(result.data.marmitaId),
            bebidaId: result.data.bebidaId ? Number(result.data.bebidaId) : null,
            quantidade: Number(result.data.quantidade),
            status: result.data.status
        }

        try {
            if (id) {
                await api.put(`/pedidos/${id}`, body)
                mostrarSucesso("Pedido editado com sucesso")
            } else {
                await api.post("/pedidos", body)
                mostrarSucesso("Pedido realizado com sucesso")
            }

            navigate("/pedidos")
        } catch {
            // a mensagem de erro já aparece no toast (api/axios.ts)
        } finally {
            setLoading(false);
        }
    }

    async function loadOpcoes() {
        const marmitasResponse = await api.get<Pagina<Marmita>>("/marmitas?limite=100")
        setMarmitas(marmitasResponse.data.dados)

        const bebidasResponse = await api.get<Pagina<Bebida>>("/bebidas?limite=100")
        setBebidas(bebidasResponse.data.dados)
    }

    async function loadPedido() {
        if (!id) return;

        const response = await api.get<Pedido>(`/pedidos/${id}`)
        const pedido = response.data;

        setForm({
            marmitaId: String(pedido.marmitaId),
            bebidaId: pedido.bebidaId ? String(pedido.bebidaId) : "",
            quantidade: String(pedido.quantidade),
            status: pedido.status
        })
    }

    useEffect(() => {
        const token = localStorage.getItem("token")
        if (!token) {
            navigate("/login")
            return;
        }

        loadOpcoes()
        loadPedido()
    }, [])

    return (
        <>
            <Header />

            <form onSubmit={onFormSubmit} className="form-box">
                <div className="field">
                    <label>Marmita</label>
                    <select
                        value={form.marmitaId}
                        onChange={(ev) => setForm({ ...form, marmitaId: ev.target.value })}
                    >
                        <option value="">Selecione...</option>
                        {
                            marmitas.map((marmita) => (
                                <option key={marmita.id} value={marmita.id}>
                                    {marmita.nome} - {formatarPreco(marmita.preco)}
                                </option>
                            ))
                        }
                    </select>
                    {errors.marmitaId && <span className="field-error">{errors.marmitaId.join(", ")}</span>}
                </div>

                <div className="field">
                    <label>Bebida (opcional)</label>
                    <select
                        value={form.bebidaId}
                        onChange={(ev) => setForm({ ...form, bebidaId: ev.target.value })}
                    >
                        <option value="">Sem bebida</option>
                        {
                            bebidas.map((bebida) => (
                                <option key={bebida.id} value={bebida.id}>
                                    {bebida.nome} ({bebida.volumeMl} ml) - {formatarPreco(bebida.preco)}
                                </option>
                            ))
                        }
                    </select>
                </div>

                <div className="field">
                    <label>Quantidade</label>
                    <input
                        type="number"
                        min="1"
                        max="50"
                        value={form.quantidade}
                        onChange={(ev) => setForm({ ...form, quantidade: ev.target.value })}
                    />
                    {errors.quantidade && <span className="field-error">{errors.quantidade.join(", ")}</span>}
                </div>

                <div className="field">
                    <label>Status</label>
                    <select
                        value={form.status}
                        onChange={(ev) => setForm({ ...form, status: ev.target.value })}
                    >
                        {
                            STATUS.map((status) => (
                                <option key={status} value={status}>{status}</option>
                            ))
                        }
                    </select>
                    {errors.status && <span className="field-error">{errors.status.join(", ")}</span>}
                </div>

                <p className="card-subtitle">
                    Total estimado: <strong className="card-preco">{formatarPreco(calcularPrevia())}</strong>
                </p>

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        Salvar
                    </button>
                </div>
            </form>
        </>
    )
}

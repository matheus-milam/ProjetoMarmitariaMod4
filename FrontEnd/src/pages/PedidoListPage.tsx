import { useEffect, useState } from "react";
import { api } from "../api/axios";
import { Header } from "../componentes/Header";
import { Pagination } from "../componentes/Paginacao";
import { Link, useNavigate } from "react-router-dom";
import { mostrarSucesso } from "../utils/notificacao";
import { formatarPreco } from "../utils/formatar";
import type { Pedido } from "../types/pedido";
import type { Pagina } from "../types/pagina";

export function PedidoListPage() {
    const [pedidos, setPedidos] = useState<Pedido[]>([])
    const [pagina, setPagina] = useState(1)
    const [totalPaginas, setTotalPaginas] = useState(1)
    const navigate = useNavigate();

    async function loadPedidos(paginaAtual: number) {
        const response = await api.get<Pagina<Pedido>>(`/pedidos?pagina=${paginaAtual}&limite=8`);
        setPedidos(response.data.dados);
        setTotalPaginas(response.data.totalPaginas);
    }

    async function deletePedido(id: number) {
        const resposta = confirm("Deseja realmente deletar este pedido?")

        if (resposta === true) {
            try {
                await api.delete(`/pedidos/${id}`)
            } catch {
                // a mensagem de erro já aparece no toast (api/axios.ts)
                return;
            }

            mostrarSucesso("Pedido removido com sucesso")

            loadPedidos(pagina);
        }
    }

    useEffect(() => {
        const token = localStorage.getItem("token")
        if (!token) {
            navigate("/login")
            return;
        }

        loadPedidos(pagina);
    }, [pagina])

    return (
        <>
            <Header />

            <div className="toolbar">
                <h2>Pedidos</h2>
                <Link to="/pedidos/cadastro" className="btn btn-primary">Fazer pedido</Link>
            </div>

            {pedidos.length === 0 && <p className="empty-state">Nenhum pedido feito</p>}

            <div className="card-grid">
                {
                    pedidos.map((pedido) => {
                        return (
                            <div key={pedido.id} className="card">
                                <h3>Pedido #{pedido.id}</h3>

                                <div className="tags">
                                    <span className="tag tag-laranja">{pedido.status}</span>
                                </div>

                                <p className="card-subtitle">
                                    {pedido.quantidade}x {pedido.marmita?.nome}
                                </p>
                                <p className="card-subtitle">
                                    {pedido.bebida ? `Bebida: ${pedido.bebida.nome}` : "Sem bebida"}
                                </p>

                                <p className="card-preco">{formatarPreco(pedido.valorTotal)}</p>

                                <div className="card-actions card-actions-row">
                                    <Link to={`/pedidos/${pedido.id}/editar`} className="btn btn-secondary">
                                        Editar
                                    </Link>
                                    <button onClick={() => deletePedido(pedido.id)} className="btn btn-danger">
                                        Excluir
                                    </button>
                                </div>
                            </div>
                        )
                    })
                }
            </div>

            <Pagination pagina={pagina} totalPaginas={totalPaginas} onChangePage={setPagina} />
        </>
    )
}

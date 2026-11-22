import { useEffect, useState } from "react";
import { api } from "../api/axios";
import { Header } from "../componentes/Header";
import { Pagination } from "../componentes/Paginacao";
import { Link, useNavigate } from "react-router-dom";
import { showSuccess } from "../utils/notificacao";
import { formatPrice } from "../utils/formatar";
import type { Bebida } from "../types/bebida";
import type { Categoria } from "../types/categoria";
import type { Pagina } from "../types/pagina";

export function BebidaListPage() {
    const [bebidas, setBebidas] = useState<Bebida[]>([])
    const [categorias, setCategorias] = useState<Categoria[]>([])
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const navigate = useNavigate();

    async function loadBebidas(currentPage: number) {
        const response = await api.get<Pagina<Bebida>>(`/bebidas?pagina=${currentPage}&limite=8`);
        setBebidas(response.data.dados);
        setTotalPages(response.data.totalPaginas);
    }

    async function loadCategorias() {
        const response = await api.get<Pagina<Categoria>>("/categorias?limite=100");
        setCategorias(response.data.dados);
    }

    function getCategoriaName(categoriaId: number): string {
        return categorias.find((categoria) => categoria.id === categoriaId)?.nome ?? ""
    }

    async function deleteBebida(id: number) {
        const confirmed = confirm("Deseja realmente deletar esta bebida?")

        if (confirmed === true) {
            try {
                await api.delete(`/bebidas/${id}`)
            } catch {
                // a mensagem de erro já aparece no toast (api/axios.ts)
                return;
            }

            showSuccess("Bebida removida com sucesso")

            loadBebidas(page);
        }
    }

    useEffect(() => {
        const token = localStorage.getItem("token")
        if (!token) {
            navigate("/login")
            return;
        }

        loadCategorias();
    }, [])

    useEffect(() => {
        if (!localStorage.getItem("token")) return;

        loadBebidas(page);
    }, [page])

    return (
        <>
            <Header />

            <div className="toolbar">
                <h2>Bebidas</h2>
                <Link to="/bebidas/cadastro" className="btn btn-primary">Cadastrar bebida</Link>
            </div>

            {bebidas.length === 0 && <p className="empty-state">Nenhuma bebida cadastrada</p>}

            <div className="card-grid">
                {
                    bebidas.map((bebida) => {
                        return (
                            <div key={bebida.id} className="card">
                                <h3>{bebida.nome}</h3>
                                <p className="card-subtitle">{bebida.volumeMl} ml</p>

                                <div className="tags">
                                    <span className="tag">{getCategoriaName(bebida.categoriaId)}</span>
                                </div>

                                <p className="card-preco">{formatPrice(bebida.preco)}</p>

                                <div className="card-actions card-actions-row">
                                    <Link to={`/bebidas/${bebida.id}/editar`} className="btn btn-secondary">
                                        Editar
                                    </Link>
                                    <button onClick={() => deleteBebida(bebida.id)} className="btn btn-danger">
                                        Excluir
                                    </button>
                                </div>
                            </div>
                        )
                    })
                }
            </div>

            <Pagination page={page} totalPages={totalPages} onChangePage={setPage} />
        </>
    )
}

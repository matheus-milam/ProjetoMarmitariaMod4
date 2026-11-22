import { useEffect, useState } from "react";
import { api } from "../api/axios";
import { Header } from "../componentes/Header";
import { Pagination } from "../componentes/Paginacao";
import { Link, useNavigate } from "react-router-dom";
import { showSuccess } from "../utils/notificacao";
import { formatPrice } from "../utils/formatar";
import type { Marmita } from "../types/marmita";
import type { Categoria } from "../types/categoria";
import type { Pagina } from "../types/pagina";

export function MarmitaListPage() {
    const [marmitas, setMarmitas] = useState<Marmita[]>([])
    const [categorias, setCategorias] = useState<Categoria[]>([])
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const navigate = useNavigate();

    async function loadMarmitas(currentPage: number) {
        const response = await api.get<Pagina<Marmita>>(`/marmitas?pagina=${currentPage}&limite=8`);
        setMarmitas(response.data.dados);
        setTotalPages(response.data.totalPaginas);
    }

    async function loadCategorias() {
        const response = await api.get<Pagina<Categoria>>("/categorias?limite=100");
        setCategorias(response.data.dados);
    }

    function getCategoriaName(categoriaId: number): string {
        return categorias.find((categoria) => categoria.id === categoriaId)?.nome ?? ""
    }

    async function deleteMarmita(id: number) {
        const confirmed = confirm("Deseja realmente deletar esta marmita?")

        if (confirmed === true) {
            try {
                await api.delete(`/marmitas/${id}`)
            } catch {
                // a mensagem de erro já aparece no toast (api/axios.ts)
                return;
            }

            showSuccess("Marmita removida com sucesso")

            loadMarmitas(page);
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

        loadMarmitas(page);
    }, [page])

    return (
        <>
            <Header />

            <div className="toolbar">
                <h2>Marmitas</h2>
                <Link to="/marmitas/cadastro" className="btn btn-primary">Cadastrar marmita</Link>
            </div>

            {marmitas.length === 0 && <p className="empty-state">Nenhuma marmita cadastrada</p>}

            <div className="card-grid">
                {
                    marmitas.map((marmita) => {
                        return (
                            <div key={marmita.id} className="card">
                                <h3>{marmita.nome}</h3>
                                <p className="card-subtitle">{marmita.descricao}</p>

                                <div className="tags">
                                    <span className="tag">{getCategoriaName(marmita.categoriaId)}</span>
                                </div>

                                <p className="card-preco">{formatPrice(marmita.preco)}</p>

                                <div className="card-actions card-actions-row">
                                    <Link to={`/marmitas/${marmita.id}/editar`} className="btn btn-secondary">
                                        Editar
                                    </Link>
                                    <button onClick={() => deleteMarmita(marmita.id)} className="btn btn-danger">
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

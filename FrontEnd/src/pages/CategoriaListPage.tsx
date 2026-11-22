import { useEffect, useState } from "react";
import { api } from "../api/axios";
import { Header } from "../componentes/Header";
import { Pagination } from "../componentes/Paginacao";
import { Link, useNavigate } from "react-router-dom";
import { showSuccess } from "../utils/notificacao";
import type { Categoria } from "../types/categoria";
import type { Pagina } from "../types/pagina";

export function CategoriaListPage() {
    const [categorias, setCategorias] = useState<Categoria[]>([])
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const navigate = useNavigate();

    async function loadCategorias(currentPage: number) {
        const response = await api.get<Pagina<Categoria>>(`/categorias?pagina=${currentPage}&limite=8`);
        setCategorias(response.data.dados);
        setTotalPages(response.data.totalPaginas);
    }

    async function deleteCategoria(id: number) {
        const confirmed = confirm("Deseja realmente deletar esta categoria?")

        if (confirmed === true) {
            try {
                await api.delete(`/categorias/${id}`)
            } catch {
                // a mensagem de erro já aparece no toast (api/axios.ts)
                return;
            }

            showSuccess("Categoria removida com sucesso")

            loadCategorias(page);
        }
    }

    useEffect(() => {
        const token = localStorage.getItem("token")
        if (!token) {
            navigate("/login")
            return;
        }

        loadCategorias(page);
    }, [page])

    return (
        <>
            <Header />

            <div className="toolbar">
                <h2>Categorias</h2>
                <Link to="/categorias/cadastro" className="btn btn-primary">Cadastrar categoria</Link>
            </div>

            {categorias.length === 0 && <p className="empty-state">Nenhuma categoria cadastrada</p>}

            <div className="card-grid">
                {
                    categorias.map((categoria) => {
                        return (
                            <div key={categoria.id} className="card">
                                <h3>{categoria.nome}</h3>
                                <p className="card-subtitle">{categoria.descricao}</p>

                                <div className="card-actions card-actions-row">
                                    <Link to={`/categorias/${categoria.id}/editar`} className="btn btn-secondary">
                                        Editar
                                    </Link>
                                    <button onClick={() => deleteCategoria(categoria.id)} className="btn btn-danger">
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

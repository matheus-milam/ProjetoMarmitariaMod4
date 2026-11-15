import { useEffect, useState } from "react";
import { api } from "../api/axios";
import { Header } from "../componentes/Header";
import { Pagination } from "../componentes/Paginacao";
import { Link, useNavigate } from "react-router-dom";
import { mostrarSucesso } from "../utils/notificacao";
import { formatarPreco } from "../utils/formatar";
import type { Marmita } from "../types/marmita";
import type { Categoria } from "../types/categoria";
import type { Pagina } from "../types/pagina";

export function MarmitaListPage() {
    const [marmitas, setMarmitas] = useState<Marmita[]>([])
    const [categorias, setCategorias] = useState<Categoria[]>([])
    const [pagina, setPagina] = useState(1)
    const [totalPaginas, setTotalPaginas] = useState(1)
    const navigate = useNavigate();

    async function loadMarmitas(paginaAtual: number) {
        const response = await api.get<Pagina<Marmita>>(`/marmitas?pagina=${paginaAtual}&limite=8`);
        setMarmitas(response.data.dados);
        setTotalPaginas(response.data.totalPaginas);
    }

    async function loadCategorias() {
        const response = await api.get<Pagina<Categoria>>("/categorias?limite=100");
        setCategorias(response.data.dados);
    }

    function nomeDaCategoria(categoriaId: number): string {
        return categorias.find((categoria) => categoria.id === categoriaId)?.nome ?? ""
    }

    async function deleteMarmita(id: number) {
        const resposta = confirm("Deseja realmente deletar esta marmita?")

        if (resposta === true) {
            try {
                await api.delete(`/marmitas/${id}`)
            } catch {
                // a mensagem de erro já aparece no toast (api/axios.ts)
                return;
            }

            mostrarSucesso("Marmita removida com sucesso")

            loadMarmitas(pagina);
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

        loadMarmitas(pagina);
    }, [pagina])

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
                                    <span className="tag">{nomeDaCategoria(marmita.categoriaId)}</span>
                                </div>

                                <p className="card-preco">{formatarPreco(marmita.preco)}</p>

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

            <Pagination pagina={pagina} totalPaginas={totalPaginas} onChangePage={setPagina} />
        </>
    )
}

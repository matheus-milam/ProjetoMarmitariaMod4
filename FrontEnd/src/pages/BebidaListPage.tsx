import { useEffect, useState } from "react";
import { api } from "../api/axios";
import { Header } from "../componentes/Header";
import { Pagination } from "../componentes/Paginacao";
import { Link, useNavigate } from "react-router-dom";
import { mostrarSucesso } from "../utils/notificacao";
import { formatarPreco } from "../utils/formatar";
import type { Bebida } from "../types/bebida";
import type { Categoria } from "../types/categoria";
import type { Pagina } from "../types/pagina";

export function BebidaListPage() {
    const [bebidas, setBebidas] = useState<Bebida[]>([])
    const [categorias, setCategorias] = useState<Categoria[]>([])
    const [pagina, setPagina] = useState(1)
    const [totalPaginas, setTotalPaginas] = useState(1)
    const navigate = useNavigate();

    async function loadBebidas(paginaAtual: number) {
        const response = await api.get<Pagina<Bebida>>(`/bebidas?pagina=${paginaAtual}&limite=8`);
        setBebidas(response.data.dados);
        setTotalPaginas(response.data.totalPaginas);
    }

    async function loadCategorias() {
        const response = await api.get<Pagina<Categoria>>("/categorias?limite=100");
        setCategorias(response.data.dados);
    }

    function nomeDaCategoria(categoriaId: number): string {
        return categorias.find((categoria) => categoria.id === categoriaId)?.nome ?? ""
    }

    async function deleteBebida(id: number) {
        const resposta = confirm("Deseja realmente deletar esta bebida?")

        if (resposta === true) {
            try {
                await api.delete(`/bebidas/${id}`)
            } catch {
                // a mensagem de erro já aparece no toast (api/axios.ts)
                return;
            }

            mostrarSucesso("Bebida removida com sucesso")

            loadBebidas(pagina);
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

        loadBebidas(pagina);
    }, [pagina])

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
                                    <span className="tag">{nomeDaCategoria(bebida.categoriaId)}</span>
                                </div>

                                <p className="card-preco">{formatarPreco(bebida.preco)}</p>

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

            <Pagination pagina={pagina} totalPaginas={totalPaginas} onChangePage={setPagina} />
        </>
    )
}

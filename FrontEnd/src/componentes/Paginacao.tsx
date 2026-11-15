type Props = {
    pagina: number;
    totalPaginas: number;
    onChangePage: (pagina: number) => void;
}

export function Pagination({ pagina, totalPaginas, onChangePage }: Props) {
    if (totalPaginas <= 1) return null;

    return (
        <div className="paginacao">
            <button
                className="btn btn-secondary"
                disabled={pagina <= 1}
                onClick={() => onChangePage(pagina - 1)}
            >
                Anterior
            </button>

            <span>Página {pagina} de {totalPaginas}</span>

            <button
                className="btn btn-secondary"
                disabled={pagina >= totalPaginas}
                onClick={() => onChangePage(pagina + 1)}
            >
                Próxima
            </button>
        </div>
    )
}

type Props = {
    page: number;
    totalPages: number;
    onChangePage: (page: number) => void;
}

export function Pagination({ page, totalPages, onChangePage }: Props) {
    if (totalPages <= 1) return null;

    return (
        <div className="paginacao">
            <button
                className="btn btn-secondary"
                disabled={page <= 1}
                onClick={() => onChangePage(page - 1)}
            >
                Anterior
            </button>

            <span>Página {page} de {totalPages}</span>

            <button
                className="btn btn-secondary"
                disabled={page >= totalPages}
                onClick={() => onChangePage(page + 1)}
            >
                Próxima
            </button>
        </div>
    )
}

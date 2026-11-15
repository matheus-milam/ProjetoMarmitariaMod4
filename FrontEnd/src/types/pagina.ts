export type Pagina<T> = {
    dados: T[];
    pagina: number;
    limite: number;
    total: number;
    totalPaginas: number;
}

import { Request } from "express";

export interface Page<T> {
	dados: T[];
	pagina: number;
	limite: number;
	total: number;
	totalPaginas: number;
}

export function getPagination(query: Request["query"]) {
	const page = Math.max(Number(query.pagina) || 1, 1);
	const limit = Math.min(Math.max(Number(query.limite) || 10, 1), 100);
	return { page, limit, offset: (page - 1) * limit };
}

export function buildPage<T>(data: T[], total: number, page: number, limit: number): Page<T> {
	return { dados: data, 
		pagina: page, 
		limite: limit, total, 
		totalPaginas: Math.ceil(total / limit) };
}

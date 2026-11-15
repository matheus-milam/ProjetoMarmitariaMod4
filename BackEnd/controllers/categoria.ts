import { Request, Response } from "express";
import { Categoria } from "../entities/categoria";
import { CategoriaModel } from "../entities/categoriamodel";
import { buildPage, getPagination } from "../utils/pagination";

export async function listAllCategorias(req: Request, res: Response) {
	const { page, limit, offset } = getPagination(req.query);

	const { count, rows } = await CategoriaModel.findAndCountAll({
		limit,
		offset,
		order: [["id", "ASC"]],
	});

	return res.json(buildPage(rows.map((categoria) => categoria.convertToResponse()), count, page, limit));
}

export async function listById(req: Request, res: Response) {
	const id: number = Number(req.params.id);
	const categoria = await CategoriaModel.findByPk(id);

	if (!categoria) {
		return res.status(404).json({ erro: "Categoria não encontrada" });
	}

	return res.json(categoria.convertToResponse());
}

export async function createCategoria(req: Request, res: Response) {
	const categoria = Categoria.create(req.body);

	const created = await CategoriaModel.create(categoria.toPersistence());

	return res.status(201).json(created.convertToResponse());
}

export async function updateCategoria(req: Request, res: Response) {
	const id: number = Number(req.params.id);
	const existing = await CategoriaModel.findByPk(id);

	if (!existing) {
		return res.status(404).json({ erro: "Categoria não encontrada" });
	}

	const categoria = Categoria.create(req.body);

	await existing.update(categoria.toPersistence());

	return res.json(existing.convertToResponse());
}

export async function deleteCategoria(req: Request, res: Response) {
	const id: number = Number(req.params.id);
	const categoria = await CategoriaModel.findByPk(id);

	if (!categoria) {
		return res.status(404).json({ erro: "Categoria não encontrada" });
	}

	await categoria.destroy();

	return res.status(204).send();
}

import { Request, Response } from "express";
import { Bebida } from "../entities/bebida";
import { BebidaModel } from "../entities/bebidamodel";
import { CategoriaModel } from "../entities/categoriamodel";
import { buildPage, getPagination } from "../utils/pagination";


export async function listAllBebidas(req: Request, res: Response) {
	const { page, limit, offset } = getPagination(req.query);

	const { count, rows } = await BebidaModel.findAndCountAll({
		limit,
		offset,
		order: [["id", "ASC"]],
	});

	return res.json(buildPage(rows.map((bebida) => bebida.convertToResponse()), count, page, limit));
}


export async function listById(req: Request, res: Response) {
	const id: number = Number(req.params.id);
	const bebida = await BebidaModel.findByPk(id);

	if (!bebida) {
		return res.status(404).json({ erro: "Bebida não encontrada" });
	}

	return res.json(bebida.convertToResponse());
}

export async function createBebida(req: Request, res: Response) {
	const bebida = Bebida.create(req.body);

	const categoria = await CategoriaModel.findByPk(bebida.categoriaId);
	if (!categoria) {
		return res.status(404).json({ erro: "Categoria não encontrada" });
	}

	const created = await BebidaModel.create(bebida.toPersistence());

	return res.status(201).json(created.convertToResponse());
}

export async function updateBebida(req: Request, res: Response) {
	const id: number = Number(req.params.id);
	const existing = await BebidaModel.findByPk(id);

	if (!existing) {
		return res.status(404).json({ erro: "Bebida não encontrada" });
	}

	const bebida = Bebida.create(req.body);

	const categoria = await CategoriaModel.findByPk(bebida.categoriaId);
	if (!categoria) {
		return res.status(404).json({ erro: "Categoria não encontrada" });
	}

	await existing.update(bebida.toPersistence());

	return res.json(existing.convertToResponse());
}

export async function deleteBebida(req: Request, res: Response) {
	const id: number = Number(req.params.id);
	const bebida = await BebidaModel.findByPk(id);

	if (!bebida) {
		return res.status(404).json({ erro: "Bebida não encontrada" });
	}

	await bebida.destroy();

	return res.status(204).send();
}

import { Request, Response } from "express";
import { Marmita } from "../entities/marmita";
import { MarmitaModel } from "../entities/marmitamodel";
import { CategoriaModel } from "../entities/categoriamodel";
import { buildPage, getPagination } from "../utils/pagination";

export async function listAllMarmitas(req: Request, res: Response) {
	const { page, limit, offset } = getPagination(req.query);

	const { count, rows } = await MarmitaModel.findAndCountAll({
		limit,
		offset,
		order: [["id", "ASC"]],
	});

	return res.json(buildPage(rows.map((marmita) => marmita.convertToResponse()), count, page, limit));
}

export async function listById(req: Request, res: Response) {
	const id: number = Number(req.params.id);
	const marmita = await MarmitaModel.findByPk(id);

	if (!marmita) {
		return res.status(404).json({ erro: "Marmita não encontrada" });
	}

	return res.json(marmita.convertToResponse());
}

export async function createMarmita(req: Request, res: Response) {
	const marmita = Marmita.create(req.body);

	const categoria = await CategoriaModel.findByPk(marmita.categoriaId);
	if (!categoria) {
		return res.status(404).json({ erro: "Categoria não encontrada" });
	}

	const created = await MarmitaModel.create(marmita.toPersistence());

	return res.status(201).json(created.convertToResponse());
}

export async function updateMarmita(req: Request, res: Response) {
	const id: number = Number(req.params.id);
	const existing = await MarmitaModel.findByPk(id);

	if (!existing) {
		return res.status(404).json({ erro: "Marmita não encontrada" });
	}

	const marmita = Marmita.create(req.body);

	const categoria = await CategoriaModel.findByPk(marmita.categoriaId);
	if (!categoria) {
		return res.status(404).json({ erro: "Categoria não encontrada" });
	}

	await existing.update(marmita.toPersistence());

	return res.json(existing.convertToResponse());
}

export async function deleteMarmita(req: Request, res: Response) {
	const id: number = Number(req.params.id);
	const marmita = await MarmitaModel.findByPk(id);

	if (!marmita) {
		return res.status(404).json({ erro: "Marmita não encontrada" });
	}

	await marmita.destroy();

	return res.status(204).send();
}

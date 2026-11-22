import { Request, Response } from "express";
import { Pedido } from "../entities/pedido";
import { PedidoModel } from "../entities/pedidomodel";
import { MarmitaModel } from "../entities/marmitamodel";
import { BebidaModel } from "../entities/bebidamodel";
import { NotFoundError } from "../errors/errors";
import { buildPage, getPagination } from "../utils/pagination";

const include = [
	{ model: MarmitaModel, as: "marmita" },
	{ model: BebidaModel, as: "bebida" },
];

async function setTotal(pedido: Pedido) {
	const marmita = await MarmitaModel.findByPk(pedido.marmitaId);
	if (!marmita) {
		throw new NotFoundError("Marmita não encontrada");
	}

	let bebidaPrice = 0;
	if (pedido.bebidaId !== null) {
		const bebida = await BebidaModel.findByPk(pedido.bebidaId);
		if (!bebida) {
			throw new NotFoundError("Bebida não encontrada");
		}
		bebidaPrice = Number(bebida.preco);
	}

	pedido.calculateTotal(Number(marmita.preco), bebidaPrice);
}

export async function listAllPedidos(req: Request, res: Response) {
	const { page, limit, offset } = getPagination(req.query);

	const { count, rows } = await PedidoModel.findAndCountAll({
		include,
		limit,
		offset,
		order: [["id", "DESC"]],
	});

	return res.json(buildPage(rows.map((pedido) => pedido.convertToResponse()), count, page, limit));
}

export async function listById(req: Request, res: Response) {
	const id: number = Number(req.params.id);
	const pedido = await PedidoModel.findByPk(id, { include });

	if (!pedido) {
		return res.status(404).json({ erro: "Pedido não encontrado" });
	}

	return res.json(pedido.convertToResponse());
}

export async function createPedido(req: Request, res: Response) {
	const pedido = Pedido.create(req.body, res.locals.userId);
	await setTotal(pedido);

	const created = await PedidoModel.create(pedido.toPersistence());
	const found = await PedidoModel.findByPk(created.id, { include });

	return res.status(201).json((found ?? created).convertToResponse());
}

export async function updatePedido(req: Request, res: Response) {
	const id: number = Number(req.params.id);
	const existing = await PedidoModel.findByPk(id);

	if (!existing) {
		return res.status(404).json({ erro: "Pedido não encontrado" });
	}

	const pedido = Pedido.create(req.body, existing.usuarioId);
	await setTotal(pedido);

	await existing.update(pedido.toPersistence());
	const found = await PedidoModel.findByPk(existing.id, { include });

	return res.json((found ?? existing).convertToResponse());
}

export async function deletePedido(req: Request, res: Response) {
	const id: number = Number(req.params.id);
	const pedido = await PedidoModel.findByPk(id);

	if (!pedido) {
		return res.status(404).json({ erro: "Pedido não encontrado" });
	}

	await pedido.destroy();

	return res.status(204).send();
}

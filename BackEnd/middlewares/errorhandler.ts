import { NextFunction, Request, Response } from "express";
import { ForeignKeyConstraintError } from "sequelize";
import { AppError } from "../errors/errors";

// Recebe qualquer erro lançado nos controllers e devolve a resposta certa
export function errorHandler(error: unknown, req: Request, res: Response, next: NextFunction) {
	if (error instanceof AppError) {
		res.status(error.statusCode).json({ erro: error.message });
		return;
	}

	if (error instanceof SyntaxError) {
		res.status(400).json({ erro: "JSON inválido no corpo da requisição" });
		return;
	}

	if (error instanceof ForeignKeyConstraintError) {
		res.status(409).json({ erro: "Não é possível apagar: existem registros ligados a este" });
		return;
	}

	console.error(error);
	res.status(500).json({ erro: "Erro interno do servidor" });
}

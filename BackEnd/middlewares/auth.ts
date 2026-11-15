import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

// Garante que o usuário está logado e guarda o id dele em res.locals.userId
export function requireAuth(req: Request, res: Response, next: NextFunction) {
	const header = req.headers.authorization;
	if (!header?.startsWith("Bearer ")) {
		return res.status(401).json({ erro: "Você precisa estar logado. Envie o token no cabeçalho Authorization." });
	}

	try {
		const payload = jwt.verify(header.slice(7), process.env.JWT_SECRET as string) as jwt.JwtPayload;
		res.locals.userId = Number(payload.sub);
		next();
	} catch (error) {
		if (error instanceof jwt.TokenExpiredError) {
			return res.status(401).json({ erro: "Sua sessão expirou. Faça login novamente." });
		}
		return res.status(401).json({ erro: "Token inválido. Faça login novamente." });
	}
}

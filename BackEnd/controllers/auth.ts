import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UserModel } from "../entities/usermodel";
import { isValidEmail } from "../validators/email";

// Login do usuário (retorna o token JWT)
export async function login(req: Request, res: Response) {
	const { email, senha } = req.body ?? {};

	if (!email || !senha) {
		return res.status(400).json({ erro: "E-mail e senha são obrigatórios" });
	}

	const cleanEmail = String(email).trim().toLowerCase();
	if (!isValidEmail(cleanEmail)) {
		return res.status(400).json({ erro: "E-mail inválido" });
	}

	const user = await UserModel.findOne({ where: { email: cleanEmail } });
	const correctPassword = user ? await bcrypt.compare(String(senha), user.senha) : false;

	if (!user || !correctPassword) {
		return res.status(401).json({ erro: "E-mail ou senha incorretos" });
	}

	const token = jwt.sign({}, process.env.JWT_SECRET as string, {
		subject: String(user.id),
		expiresIn: "1d",
	});

	return res.json({ token, usuario: user.convertToResponse() });
}

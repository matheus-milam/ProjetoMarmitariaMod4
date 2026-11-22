import { Request, Response } from "express";
import { User } from "../entities/user";
import { UserModel } from "../entities/usermodel";
import { buildPage, getPagination } from "../utils/pagination";

export async function createUser(req: Request, res: Response) {
	let user: User;

	// Erros de validação (CPF, e-mail, senha, nome) caem aqui: 400
	try {
		user = await User.create(req.body);
	} catch (error) {
		return res.status(400).json({ erro: (error as Error).message });
	}

	// Erros do banco ou do servidor caem aqui: 500
	try {
		const existingEmail = await UserModel.findOne({ where: { email: user.email } });
		if (existingEmail) {
			return res.status(409).json({ erro: "E-mail já cadastrado" });
		}

		const existingCpf = await UserModel.findOne({ where: { cpf: user.cpf } });
		if (existingCpf) {
			return res.status(409).json({ erro: "CPF já cadastrado" });
		}

		const created = await UserModel.create(user.toPersistence());
		return res.status(201).json(created.convertToResponse());
	} catch (error) {
		console.error(error);
		return res.status(500).json({ erro: "Erro interno do servidor" });
	}
}

export async function listAllUsers(req: Request, res: Response) {
	const { page, limit, offset } = getPagination(req.query);

	const { count, rows } = await UserModel.findAndCountAll({
		limit,
		offset,
		order: [["id", "ASC"]],
	});

	return res.json(buildPage(rows.map((user) => user.convertToResponse()), count, page, limit));
}

export async function listById(req: Request, res: Response) {
	try {
		const user = await UserModel.findByPk(Number(req.params.id));
		if (!user) {
			return res.status(404).json({ erro: "Usuário não encontrado" });
		}
		return res.json(user.convertToResponse());
	} catch (error) {
		console.error(error);
		return res.status(500).json({ erro: "Erro interno do servidor" });
	}
}

// ===== ADICIONADO: edição do próprio usuário (mesmo padrão do createUser) =====
export async function updateUser(req: Request, res: Response) {
	const id = Number(req.params.id);

	if (id !== res.locals.userId) {
		return res.status(403).json({ erro: "Você só pode editar o seu próprio usuário" });
	}

	const existing = await UserModel.findByPk(id);
	if (!existing) {
		return res.status(404).json({ erro: "Usuário não encontrado" });
	}

	const { nome, cpf, senha, email } = req.body ?? {};
	if (email !== undefined && String(email).trim().toLowerCase() !== existing.email) {
		return res.status(400).json({ erro: "O e-mail não pode ser alterado" });
	}

	let user: User;

	// Reaproveita as validações do cadastro (campos obrigatórios, CPF e senha): 400
	try {
		user = await User.create({ nome, cpf, senha, email: existing.email });
	} catch (error) {
		return res.status(400).json({ erro: (error as Error).message });
	}

	// Erros do banco ou do servidor caem aqui: 500
	try {
		const cpfInUse = await UserModel.findOne({ where: { cpf: user.cpf } });
		if (cpfInUse && cpfInUse.id !== id) {
			return res.status(409).json({ erro: "CPF já cadastrado" });
		}

		await existing.update(user.toPersistence());
		return res.json(existing.convertToResponse());
	} catch (error) {
		console.error(error);
		return res.status(500).json({ erro: "Erro interno do servidor" });
	}
}

// Alterar só a senha (PATCH): gera um novo hash com bcrypt
export async function updatePassword(req: Request, res: Response) {
	const id = Number(req.params.id);

	if (id !== res.locals.userId) {
		return res.status(403).json({ erro: "Você só pode alterar a sua própria senha" });
	}

	let passwordHash: string;

	// Erros de validação da senha caem aqui: 400
	try {
		passwordHash = await User.hashPassword(req.body?.senha);
	} catch (error) {
		return res.status(400).json({ erro: (error as Error).message });
	}

	// Erros do banco ou do servidor caem aqui: 500
	try {
		const user = await UserModel.findByPk(id);
		if (!user) {
			return res.status(404).json({ erro: "Usuário não encontrado" });
		}

		await user.update({ senha: passwordHash });
		return res.sendStatus(204);
	} catch (error) {
		console.error(error);
		return res.status(500).json({ erro: "Erro interno do servidor" });
	}
}

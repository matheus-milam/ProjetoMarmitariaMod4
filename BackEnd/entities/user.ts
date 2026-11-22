import bcrypt from "bcrypt";
import { isValidCpf, onlyNumbers } from "../validators/cpf";
import { isValidEmail } from "../validators/email";
import { getPasswordErrors } from "../validators/senha";

type DadosCadastro = { nome: string; email: string; cpf: string; senha: string };

export class User {
	private _nome: string = "";
	private _email: string = "";
	private _cpf: string = "";
	private readonly passwordHash: string;

	constructor(nome: string, email: string, cpf: string, passwordHash: string) {
		this.nome = nome;
		this.email = email;
		this.cpf = cpf;
		this.passwordHash = passwordHash;
	}

	static async hashPassword(password?: string): Promise<string> {
		const errors = getPasswordErrors(String(password ?? ""));
		if (errors.length > 0) throw new Error(errors.join("; "));

		const salt = Number(process.env.BCRYPT_SALT_ROUNDS) || 10;
		return bcrypt.hash(String(password), salt);
	}

	static async create(data?: Partial<DadosCadastro>) {
		const { nome, email, cpf, senha }: Partial<DadosCadastro> = data ?? {};

		if (!nome || !email || !cpf || !senha) {
			throw new Error("Nome, e-mail, CPF e senha são obrigatórios");
		}

		const passwordHash = await User.hashPassword(senha);

		return new User(nome, email, cpf, passwordHash);
	}

	get nome(): string {
		return this._nome;
	}
	set nome(value: string) {
		const nome = String(value ?? "").trim();
		if (nome.length < 3) throw new Error("O nome deve ter no mínimo 3 caracteres");
		this._nome = nome;
	}

	get email(): string {
		return this._email;
	}
	set email(value: string) {
		const email = String(value ?? "").trim().toLowerCase();
		if (!isValidEmail(email)) throw new Error("E-mail inválido");
		this._email = email;
	}

	get cpf(): string {
		return this._cpf;
	}
	set cpf(value: string) {
		if (!isValidCpf(String(value ?? ""))) throw new Error("CPF inválido");
		this._cpf = onlyNumbers(value);
	}

	toPersistence() {
		return { nome: this._nome, email: this._email, cpf: this._cpf, senha: this.passwordHash };
	}
}
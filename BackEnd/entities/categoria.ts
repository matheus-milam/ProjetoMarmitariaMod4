import { ValidationError } from "../errors/errors";

type DadosCategoria = { nome: string; descricao: string };

export class Categoria {
	private _nome: string = "";
	private _descricao: string = "";

	constructor(nome: string, descricao: string) {
		this.nome = nome;
		this.descricao = descricao;
	}

	static create(dados?: Partial<DadosCategoria>) {
		const { nome, descricao } = dados ?? {};
		if (!nome || !descricao) {
			throw new ValidationError("Nome e descrição são obrigatórios");
		}
		return new Categoria(nome, descricao);
	}

	get nome(): string {
		return this._nome;
	}
	set nome(valor: string) {
		const nome = String(valor ?? "").trim();
		if (nome.length < 3) {
			throw new ValidationError("O nome deve ter no mínimo 3 caracteres");
		}
		this._nome = nome;
	}

	get descricao(): string {
		return this._descricao;
	}
	set descricao(valor: string) {
		const descricao = String(valor ?? "").trim();
		if (descricao.length < 3) {
			throw new ValidationError("A descrição deve ter no mínimo 3 caracteres");
		}
		this._descricao = descricao;
	}

	toPersistence() {
		return { nome: this._nome, descricao: this._descricao };
	}
}

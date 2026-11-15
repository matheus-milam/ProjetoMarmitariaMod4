import { ValidationError } from "../errors/errors";

// Dados em comum entre Marmita e Bebida
export abstract class Produto {
	private _nome: string = "";
	private _preco: number = 0;
	private _categoriaId: number = 0;

	constructor(nome: string, preco: number, categoriaId: number) {
		this.nome = nome;
		this.preco = preco;
		this.categoriaId = categoriaId;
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

	get preco(): number {
		return this._preco;
	}
	set preco(valor: number) {
		const preco = Number(valor);
		if (!Number.isFinite(preco) || preco <= 0) {
			throw new ValidationError("O preço deve ser um número maior que zero");
		}
		this._preco = Math.round(preco * 100) / 100;
	}

	get categoriaId(): number {
		return this._categoriaId;
	}
	set categoriaId(valor: number) {
		const categoriaId = Number(valor);
		if (!Number.isInteger(categoriaId) || categoriaId < 1) {
			throw new ValidationError("A categoria informada é inválida");
		}
		this._categoriaId = categoriaId;
	}

	// Cada produto monta os seus próprios dados para o banco
	abstract toPersistence(): Record<string, unknown>;
}

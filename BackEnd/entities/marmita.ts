import { Produto } from "./produto";
import { ValidationError } from "../errors/errors";

type DadosMarmita = { nome: string; descricao: string; preco: number; categoriaId: number };

export class Marmita extends Produto {
	private _descricao: string = "";

	constructor(nome: string, descricao: string, preco: number, categoriaId: number) {
		super(nome, preco, categoriaId);
		this.descricao = descricao;
	}

	static create(data?: Partial<DadosMarmita>) {
		const { nome, descricao, preco, categoriaId } = data ?? {};
		if (!nome || !descricao || !preco || !categoriaId) {
			throw new ValidationError("Nome, descrição, preço e categoriaId são obrigatórios");
		}
		return new Marmita(nome, descricao, preco, categoriaId);
	}

	get descricao(): string {
		return this._descricao;
	}
	set descricao(value: string) {
		const descricao = String(value ?? "").trim();
		if (descricao.length < 3) {
			throw new ValidationError("A descrição deve ter no mínimo 3 caracteres");
		}
		this._descricao = descricao;
	}

	toPersistence() {
		return {
			nome: this.nome,
			descricao: this._descricao,
			preco: this.preco,
			categoriaId: this.categoriaId,
		};
	}
}

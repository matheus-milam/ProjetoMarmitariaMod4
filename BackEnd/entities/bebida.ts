import { Produto } from "./produto";
import { ValidationError } from "../errors/errors";

type DadosBebida = { nome: string; preco: number; volumeMl: number; categoriaId: number };

export class Bebida extends Produto {
	private _volumeMl: number = 0;

	constructor(nome: string, preco: number, volumeMl: number, categoriaId: number) {
		super(nome, preco, categoriaId);
		this.volumeMl = volumeMl;
	}

	static create(dados?: Partial<DadosBebida>) {
		const { nome, preco, volumeMl, categoriaId } = dados ?? {};
		if (!nome || !preco || !volumeMl || !categoriaId) {
			throw new ValidationError("Nome, preço, volumeMl e categoriaId são obrigatórios");
		}
		return new Bebida(nome, preco, volumeMl, categoriaId);
	}

	get volumeMl(): number {
		return this._volumeMl;
	}
	set volumeMl(valor: number) {
		const volumeMl = Number(valor);
		if (!Number.isInteger(volumeMl) || volumeMl < 1) {
			throw new ValidationError("O volume deve ser um número inteiro de ml maior que zero");
		}
		this._volumeMl = volumeMl;
	}

	toPersistence() {
		return {
			nome: this.nome,
			preco: this.preco,
			volumeMl: this._volumeMl,
			categoriaId: this.categoriaId,
		};
	}
}

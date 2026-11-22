import { ValidationError } from "../errors/errors";

export const STATUS_PEDIDO = ["PENDENTE", "EM_PREPARO", "ENTREGUE", "CANCELADO"] as const;
export type StatusPedido = (typeof STATUS_PEDIDO)[number];

type DadosPedido = { marmitaId: number; bebidaId: number | null; quantidade: number; status: string };

export class Pedido {
	private readonly usuarioId: number;
	private _marmitaId: number = 0;
	private _bebidaId: number | null = null;
	private _quantidade: number = 1;
	private _status: StatusPedido = "PENDENTE";
	private _valorTotal: number = 0;

	constructor(
		usuarioId: number,
		marmitaId: number,
		bebidaId: number | null | undefined,
		quantidade: number,
		status?: string,
	) {
		this.usuarioId = usuarioId;
		this.marmitaId = marmitaId;
		this.bebidaId = bebidaId;
		this.quantidade = quantidade;
		if (status) {
			this.status = status;
		}
	}

	static create(data: Partial<DadosPedido> | undefined, usuarioId: number) {
		const { marmitaId, bebidaId, quantidade, status } = data ?? {};
		if (!marmitaId || !quantidade) {
			throw new ValidationError("marmitaId e quantidade são obrigatórios");
		}
		return new Pedido(usuarioId, marmitaId, bebidaId, quantidade, status);
	}

	get marmitaId(): number {
		return this._marmitaId;
	}
	set marmitaId(value: number) {
		const marmitaId = Number(value);
		if (!Number.isInteger(marmitaId) || marmitaId < 1) {
			throw new ValidationError("A marmita informada é inválida");
		}
		this._marmitaId = marmitaId;
	}

	get bebidaId(): number | null {
		return this._bebidaId;
	}
	set bebidaId(value: number | null | undefined) {
		if (value === undefined || value === null) {
			this._bebidaId = null;
			return;
		}
		const bebidaId = Number(value);
		if (!Number.isInteger(bebidaId) || bebidaId < 1) {
			throw new ValidationError("A bebida informada é inválida");
		}
		this._bebidaId = bebidaId;
	}

	get quantidade(): number {
		return this._quantidade;
	}
	set quantidade(value: number) {
		const quantidade = Number(value);
		if (!Number.isInteger(quantidade) || quantidade < 1 || quantidade > 50) {
			throw new ValidationError("A quantidade deve ser um número inteiro entre 1 e 50");
		}
		this._quantidade = quantidade;
	}

	get status(): StatusPedido {
		return this._status;
	}
	set status(value: string) {
		const status = String(value ?? "").trim().toUpperCase();
		if (!STATUS_PEDIDO.includes(status as StatusPedido)) {
			throw new ValidationError(`Status inválido. Use: ${STATUS_PEDIDO.join(", ")}`);
		}
		this._status = status as StatusPedido;
	}

	// O total é sempre calculado pela API, nunca informado pelo cliente
	calculateTotal(marmitaPrice: number, bebidaPrice: number = 0) {
		this._valorTotal = Math.round((marmitaPrice + bebidaPrice) * this._quantidade * 100) / 100;
	}

	toPersistence() {
		return {
			usuarioId: this.usuarioId,
			marmitaId: this._marmitaId,
			bebidaId: this._bebidaId,
			quantidade: this._quantidade,
			status: this._status,
			valorTotal: this._valorTotal,
		};
	}
}

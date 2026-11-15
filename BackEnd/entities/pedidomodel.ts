import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/sequelize";
import type { BebidaModel } from "./bebidamodel";
import type { MarmitaModel } from "./marmitamodel";

export class PedidoModel extends Model {
	declare id: number;
	declare usuarioId: number;
	declare marmitaId: number;
	declare bebidaId: number | null;
	declare quantidade: number;
	declare status: string;
	declare valorTotal: number | string;
	declare marmita?: MarmitaModel;
	declare bebida?: BebidaModel | null;

	public convertToResponse() {
		return {
			id: this.id,
			usuarioId: this.usuarioId,
			marmitaId: this.marmitaId,
			bebidaId: this.bebidaId,
			quantidade: this.quantidade,
			status: this.status,
			valorTotal: Number(this.valorTotal),
			marmita: this.marmita?.convertToResponse(),
			bebida: this.bebida?.convertToResponse(),
		};
	}
}

PedidoModel.init(
	{
		id: {
			type: DataTypes.INTEGER,
			allowNull: false,
			primaryKey: true,
			autoIncrement: true,
		},
		usuarioId: {
			type: DataTypes.INTEGER,
			allowNull: false,
		},
		marmitaId: {
			type: DataTypes.INTEGER,
			allowNull: false,
		},
		bebidaId: {
			type: DataTypes.INTEGER,
			allowNull: true,
		},
		quantidade: {
			type: DataTypes.INTEGER,
			allowNull: false,
		},
		status: {
			type: DataTypes.STRING(20),
			allowNull: false,
			defaultValue: "PENDENTE",
		},
		valorTotal: {
			type: DataTypes.DECIMAL(10, 2),
			allowNull: false,
		},
	},
	{
		sequelize,
		modelName: "Pedido",
		tableName: "pedidos",
		timestamps: true,
	},
);

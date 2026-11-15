import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/sequelize";

export class BebidaModel extends Model {
	declare id: number;
	declare nome: string;
	declare preco: number | string;
	declare volumeMl: number;
	declare categoriaId: number;

	public convertToResponse() {
		return {
			id: this.id,
			nome: this.nome,
			preco: Number(this.preco),
			volumeMl: this.volumeMl,
			categoriaId: this.categoriaId,
		};
	}
}

BebidaModel.init(
	{
		id: {
			type: DataTypes.INTEGER,
			allowNull: false,
			primaryKey: true,
			autoIncrement: true,
		},
		nome: {
			type: DataTypes.STRING(100),
			allowNull: false,
		},
		preco: {
			type: DataTypes.DECIMAL(10, 2),
			allowNull: false,
		},
		volumeMl: {
			type: DataTypes.INTEGER,
			allowNull: false,
		},
		categoriaId: {
			type: DataTypes.INTEGER,
			allowNull: false,
		},
	},
	{
		sequelize,
		modelName: "Bebida",
		tableName: "bebidas",
		timestamps: true,
	},
);

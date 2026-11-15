import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/sequelize";

export class MarmitaModel extends Model {
	declare id: number;
	declare nome: string;
	declare descricao: string;
	declare preco: number | string;
	declare categoriaId: number;

	public convertToResponse() {
		return {
			id: this.id,
			nome: this.nome,
			descricao: this.descricao,
			preco: Number(this.preco),
			categoriaId: this.categoriaId,
		};
	}
}

MarmitaModel.init(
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
		descricao: {
			type: DataTypes.STRING(255),
			allowNull: false,
		},
		preco: {
			type: DataTypes.DECIMAL(10, 2),
			allowNull: false,
		},
		categoriaId: {
			type: DataTypes.INTEGER,
			allowNull: false,
		},
	},
	{
		sequelize,
		modelName: "Marmita",
		tableName: "marmitas",
		timestamps: true,
	},
);

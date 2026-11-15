import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/sequelize";

export class CategoriaModel extends Model {
	declare id: number;
	declare nome: string;
	declare descricao: string;

	public convertToResponse(): { id: number; nome: string; descricao: string } {
		return {
			id: this.id,
			nome: this.nome,
			descricao: this.descricao,
		};
	}
}

CategoriaModel.init(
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
	},
	{
		sequelize,
		modelName: "Categoria",
		tableName: "categorias",
		timestamps: true,
	},
);

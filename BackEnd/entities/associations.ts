import { UserModel } from "./usermodel";
import { CategoriaModel } from "./categoriamodel";
import { MarmitaModel } from "./marmitamodel";
import { BebidaModel } from "./bebidamodel";
import { PedidoModel } from "./pedidomodel";


CategoriaModel.hasMany(MarmitaModel, { foreignKey: "categoriaId", onDelete: "RESTRICT" });
MarmitaModel.belongsTo(CategoriaModel, { foreignKey: "categoriaId" });


CategoriaModel.hasMany(BebidaModel, { foreignKey: "categoriaId", onDelete: "RESTRICT" });
BebidaModel.belongsTo(CategoriaModel, { foreignKey: "categoriaId" });

MarmitaModel.hasMany(PedidoModel, { foreignKey: "marmitaId", onDelete: "RESTRICT" });
PedidoModel.belongsTo(MarmitaModel, { foreignKey: "marmitaId", as: "marmita" });

BebidaModel.hasMany(PedidoModel, { foreignKey: "bebidaId", onDelete: "RESTRICT" });
PedidoModel.belongsTo(BebidaModel, { foreignKey: "bebidaId", as: "bebida" });

UserModel.hasMany(PedidoModel, { foreignKey: "usuarioId", onDelete: "RESTRICT" });
PedidoModel.belongsTo(UserModel, { foreignKey: "usuarioId" });

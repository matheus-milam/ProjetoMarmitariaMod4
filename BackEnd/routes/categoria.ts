import { Router } from "express";
import { requireAuth } from "../middlewares/auth";
import {
	createCategoria,
	deleteCategoria,
	listAllCategorias,
	listById,
	updateCategoria,
} from "../controllers/categoria";

const categoriaRouter = Router();

categoriaRouter.post("/categorias", requireAuth, createCategoria);
categoriaRouter.get("/categorias", requireAuth, listAllCategorias);
categoriaRouter.get("/categorias/:id", requireAuth, listById);
categoriaRouter.put("/categorias/:id", requireAuth, updateCategoria);
categoriaRouter.delete("/categorias/:id", requireAuth, deleteCategoria);

export default categoriaRouter;

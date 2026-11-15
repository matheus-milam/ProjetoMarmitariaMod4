import { Router } from "express";
import { requireAuth } from "../middlewares/auth";
import {
	createBebida,
	deleteBebida,
	listAllBebidas,
	listById,
	updateBebida,
} from "../controllers/bebida";

const bebidaRouter = Router();

bebidaRouter.post("/bebidas", requireAuth, createBebida);
bebidaRouter.get("/bebidas", requireAuth, listAllBebidas);
bebidaRouter.get("/bebidas/:id", requireAuth, listById);
bebidaRouter.put("/bebidas/:id", requireAuth, updateBebida);
bebidaRouter.delete("/bebidas/:id", requireAuth, deleteBebida);

export default bebidaRouter;

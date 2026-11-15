import { Router } from "express";
import { requireAuth } from "../middlewares/auth";
import {
	createPedido,
	deletePedido,
	listAllPedidos,
	listById,
	updatePedido,
} from "../controllers/pedido";

const pedidoRouter = Router();

pedidoRouter.post("/pedidos", requireAuth, createPedido);
pedidoRouter.get("/pedidos", requireAuth, listAllPedidos);
pedidoRouter.get("/pedidos/:id", requireAuth, listById);
pedidoRouter.put("/pedidos/:id", requireAuth, updatePedido);
pedidoRouter.delete("/pedidos/:id", requireAuth, deletePedido);

export default pedidoRouter;

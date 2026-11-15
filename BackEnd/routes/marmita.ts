import { Router } from "express";
import { requireAuth } from "../middlewares/auth";
import {
	createMarmita,
	deleteMarmita,
	listAllMarmitas,
	listById,
	updateMarmita,
} from "../controllers/marmita";

const marmitaRouter = Router();

marmitaRouter.post("/marmitas", requireAuth, createMarmita);
marmitaRouter.get("/marmitas", requireAuth, listAllMarmitas);
marmitaRouter.get("/marmitas/:id", requireAuth, listById);
marmitaRouter.put("/marmitas/:id", requireAuth, updateMarmita);
marmitaRouter.delete("/marmitas/:id", requireAuth, deleteMarmita);

export default marmitaRouter;

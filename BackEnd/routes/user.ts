import { Router } from "express";
import { requireAuth } from "../middlewares/auth";
import { cadastrarUsuario, listarUsuarios, buscarUsuarioPorId, editarUsuario, alterarSenha } from "../controllers/user";

const usuarioRouter = Router();

usuarioRouter.post("/usuarios", cadastrarUsuario);
usuarioRouter.get("/usuarios", requireAuth, listarUsuarios);
usuarioRouter.get("/usuarios/:id", requireAuth, buscarUsuarioPorId);
usuarioRouter.put("/usuarios/:id", requireAuth, editarUsuario);
usuarioRouter.patch("/usuarios/:id/senha", requireAuth, alterarSenha);

export default usuarioRouter;

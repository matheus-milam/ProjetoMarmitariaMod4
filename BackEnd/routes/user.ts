import { Router } from "express";
import { requireAuth } from "../middlewares/auth";
import { createUser, listAllUsers, listById, updateUser, updatePassword } from "../controllers/user";

const userRouter = Router();

userRouter.post("/usuarios", createUser);
userRouter.get("/usuarios", requireAuth, listAllUsers);
userRouter.get("/usuarios/:id", requireAuth, listById);
userRouter.put("/usuarios/:id", requireAuth, updateUser);
userRouter.patch("/usuarios/:id/senha", requireAuth, updatePassword);

export default userRouter;

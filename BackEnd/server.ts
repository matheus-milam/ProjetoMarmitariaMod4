import "dotenv/config";
import express from "express";
import { connectToDB } from "./database/sequelize";
import "./entities/associations";
import { errorHandler } from "./middlewares/errorhandler";
import authRouter from "./routes/auth";
import userRouter from "./routes/user";
import categoriaRouter from "./routes/categoria";
import marmitaRouter from "./routes/marmita";
import bebidaRouter from "./routes/bebida";
import pedidoRouter from "./routes/pedido";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("API da marmitaria no ar");
});

app.use(authRouter);
app.use(userRouter);
app.use(categoriaRouter);
app.use(marmitaRouter);
app.use(bebidaRouter);
app.use(pedidoRouter);

// Sempre por último: trata os erros lançados nas rotas
app.use(errorHandler);

connectToDB();

app.listen(Number(process.env.PORT) || 3000, () =>
    console.log(`Rodando em http://localhost:${Number(process.env.PORT) || 3000}`)
);

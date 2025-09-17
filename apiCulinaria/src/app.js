import express from "express";
import cors from 'cors';
import { conn } from "./config/sequelize.js"

import path from "node:path";
import { fileURLToPath } from "node:url";

//tabelas
import "./models/associations.js";
import "./models/chefModel.js";

//rotas
import chefRoutes from './routes/chefRoutes.js';
import usuarioRoutes from './routes/usuarioRoutes.js';
import receitasRoutes from './routes/receitasRoutes.js';
import favoritaRoutes from './routes/favoritaRoutes.js';
import curtidasRoutes from './routes/curtidasRoutes.js';
import comentariosRoutes from './routes/comentariosRoutes.js';

const app = express()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use(
    cors({
        origin: "*",
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        credentials: true
    })
);
app.use(express.json());
app.use(express.urlencoded({extended: true}))

app.use("/public", express.static(path.join(__dirname, '../public')))
conn
    .sync()
    .then(() => {
        console.log("Banco de dados conectado")
    })
    .catch((error) => console.log(error));

//usar rotas
app.use("/api/chefs", chefRoutes);
app.use("/api/receitas", receitasRoutes);
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/favoritas", favoritaRoutes);
app.use("/api/usuarios/curtidas", curtidasRoutes);
app.use("/api/comentarios", comentariosRoutes);

app.get("/", (request, response) => {
  response.status(200).json({ mensagem: "Olá, Mundo" });
});

export default app;

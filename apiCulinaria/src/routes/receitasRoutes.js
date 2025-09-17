import { Router } from "express";
import {
    atualizarReceita,
    cadastrarReceita,
    deletarReceita,
    listarReceita,
    listarReceitas
} from "../controllers/receitasController.js"

const router = Router();

router.post("/", cadastrarReceita);
router.get("/", listarReceitas);
router.get("/:id", listarReceita);
router.put("/:id", atualizarReceita);
router.delete("/:id", deletarReceita);

export default router;
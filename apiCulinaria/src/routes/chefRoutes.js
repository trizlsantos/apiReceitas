import { Router } from "express";
import {
    atualizarChefs,
    cadastrarChef,
    deletarChef,
    listarChef,
    listarChefs
} from "../controllers/chefController.js"

const router = Router();

router.post("/", cadastrarChef);
router.get("/", listarChefs);
router.get("/:id", listarChef);
router.put("/:id", atualizarChefs);
router.delete("/:id", deletarChef);

export default router;

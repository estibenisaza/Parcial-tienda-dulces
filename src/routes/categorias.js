import express from "express";

import {
  getCategorias,
  getCategoria,
  createCategoria,
  updateCategoria,
  deleteCategoria
} from "../controllers/categoriaController.js";

const router = express.Router();

router.get("/", getCategorias);

router.get("/:id", getCategoria);

router.post("/", createCategoria);

router.put("/:id", updateCategoria);

router.delete("/:id", deleteCategoria);

export default router;
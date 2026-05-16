import express from "express";

import {
  getDulces,
  getDulce,
  createDulce,
  updateDulce,
  deleteDulce,
  getResumen
} from "../controllers/dulceController.js";

const router = express.Router();

router.get("/", getDulces);

router.get("/resumen", getResumen);

router.get("/:id", getDulce);

router.post("/", createDulce);

router.put("/:id", updateDulce);

router.delete("/:id", deleteDulce);

export default router;
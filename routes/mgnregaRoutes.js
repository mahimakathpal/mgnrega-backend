import express from "express";
import { getDistrictData } from "../controllers/mgnregaController.js";

const router = express.Router();
router.get("/district", getDistrictData);

export default router;

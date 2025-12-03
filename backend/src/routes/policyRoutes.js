import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import { calculatePolicy } from "../controllers/policyController.js";

const router = express.Router();

router.post("/calculate", authMiddleware, calculatePolicy);

export default router;

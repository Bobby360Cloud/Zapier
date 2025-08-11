import { Router } from "express";
import AuthController from "../controllers/authController.js";

const router = Router();

router.get("/login", AuthController.login);
router.post("/login", AuthController.authenticate);
router.get("/register", AuthController.register);
router.post("/register", AuthController.createUser);

export default router;
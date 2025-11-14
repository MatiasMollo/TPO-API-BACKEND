import { Router } from "express";
import { register, login } from "../controllers/AuthController.js";
import { verifyToken } from "../middlewares/auth.js";
import AuthRequest from "../requests/AuthRequest.js";

const router = new Router();

router.post('/register', AuthRequest.register ,register);
router.post('/login', AuthRequest.login ,login)

export default router;
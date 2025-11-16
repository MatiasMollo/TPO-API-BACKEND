import { Router } from "express";
import { register, login } from "../controllers/AuthController.js";
import { verifyToken } from "../middlewares/auth.js";
import AuthRequest from "../requests/AuthRequest.js";
import { getCitas, storeCita } from "../controllers/CitaController.js";
import CitaRequest from "../requests/CitaRequest.js";

const router = new Router();

router.post('/register', AuthRequest.register ,register);
router.post('/login', AuthRequest.login ,login);

router.get('/citas', CitaRequest.get ,getCitas);
router.post('/citas', CitaRequest.store, storeCita)

export default router;
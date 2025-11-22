import { Router } from "express";
import { login } from "../controllers/AuthController.js";
import AuthRequest from "../requests/AuthRequest.js";

const router = new Router();

router.post('/login', AuthRequest.login ,login);

export default router;
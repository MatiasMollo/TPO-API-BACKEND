import { Router } from "express";
import { register, login } from "../controllers/AuthController.js";
import { verifyToken } from "../middlewares/auth.js";

const router = new Router();

router.post('/register',register);
router.post('/login',login)

export default router;
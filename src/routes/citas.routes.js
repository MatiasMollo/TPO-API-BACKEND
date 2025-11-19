import { Router } from "express";
import { verifyToken } from "../middlewares/auth.js";
import { getCitas, storeCita, confirmCita, cancelCita } from "../controllers/CitaController.js";
import CitaRequest from "../requests/CitaRequest.js";

const router = new Router();
const protectedRouter = new Router();
protectedRouter.use(verifyToken);

router.get('/', CitaRequest.get ,getCitas);
router.post('/', CitaRequest.store, storeCita);

protectedRouter.put('/:id/confirm', CitaRequest.confirm, confirmCita);
protectedRouter.put('/:id/cancel', CitaRequest.cancel, cancelCita);

router.use('/',protectedRouter);
export default router;
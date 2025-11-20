import { Router } from "express";
import { deleteObraSocial, getObrasSociales, storeObraSocial, updateObraSocial } from "../controllers/ObraSocialController.js";
import { verifyToken } from "../middlewares/auth.js";
import ObraSocialRequest from "../requests/ObraSocialRequest.js";

const router = new Router();
const protectedRouter = new Router();
protectedRouter.use(verifyToken);

router.get('/',getObrasSociales);

protectedRouter.post('/', ObraSocialRequest.store,storeObraSocial);
protectedRouter.put('/:id', ObraSocialRequest.update, updateObraSocial)
protectedRouter.delete('/:id', ObraSocialRequest.delete, deleteObraSocial)


router.use('/',protectedRouter);
export default router;
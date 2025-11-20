import { Router } from 'express';

import authRoutes from './auth.routes.js';
import citasRoutes from './citas.routes.js';
import obrasSocialesRoutes from './obras_sociales.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/citas', citasRoutes);
router.use('/obraSocial',obrasSocialesRoutes)

export default router;

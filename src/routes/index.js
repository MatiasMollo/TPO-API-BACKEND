import { Router } from 'express';

import authRoutes from './auth.routes.js';
import citasRoutes from './citas.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/citas', citasRoutes);

export default router;

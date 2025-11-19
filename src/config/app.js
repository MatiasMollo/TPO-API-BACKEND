import express from 'express'
import dotenv from 'dotenv'
import router from '../routes/index.js';

dotenv.config() // Carga de variables de sesión

const app = express();
app.use(express.json())
app.use('/api', router)

export default app;
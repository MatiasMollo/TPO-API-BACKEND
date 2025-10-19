import express from 'express'
import router from '../routes/routes.js'
import dotenv from 'dotenv'

dotenv.config() // Carga de variables de sesión

const app = express();
app.use(express.json())
app.use('/api', router)

export default app;
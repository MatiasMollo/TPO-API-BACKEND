import app from './config/app.js'
import { connectDB } from './config/database.js';
import { syncModels } from './models/index.js';

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await connectDB();
    await syncModels();
    app.listen(PORT, () => {
        console.log(`Escuchando en puerto ${PORT}`)
    })
}

startServer()
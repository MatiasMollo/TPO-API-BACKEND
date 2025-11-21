import express from "express";
import dotenv from "dotenv";
import router from "../routes/index.js";
import cors from "cors";

dotenv.config(); // Carga de variables de sesión

const app = express();

// habilitar CORS
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use("/api", router);

export default app;

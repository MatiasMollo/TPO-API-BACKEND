import { sequelize } from "../config/database.js";
import { Usuario } from "../models/Usuario.js";
import { Cita } from "../models/Cita.js";
import { ObraSocial } from "../models/ObraSocial.js";
import { Cliente } from "../models/Cliente.js";

import bcrypt from "bcrypt";

async function seedDatabase() {
  try {
    console.log("Sincronizando base de datos...");
    await sequelize.sync({ force: true }); // elimina todo y recrea tablas

    // Crear usuario administrador
    const passwordHash = await bcrypt.hash("administrador", 10);

    await Usuario.create({
      nombre: "Admin",
      apellido: "Principal",
      email: "admin@example.com",
      password: passwordHash,
    });

    await ObraSocial.create({
      nombre: 'OSDE'
    })

    console.log("Usuario administrador creado con éxito");
    console.log("Base de datos inicializada correctamente");
    process.exit(0);

  } catch (error) {
    console.error("Error al ejecutar seed:", error);
    process.exit(1);
  }
}

seedDatabase();

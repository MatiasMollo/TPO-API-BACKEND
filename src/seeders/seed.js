import { sequelize } from "../config/database.js";
import { Permiso } from "../models/Permiso.js";
import { Accion } from "../models/Accion.js";
import { PermisoAccion } from "../models/PermisoAccion.js";
import { Usuario } from "../models/Usuario.js";
import { Cita } from "../models/Cita.js";
import { ObraSocial } from "../models/ObraSocial.js";
import { Cliente } from "../models/Cliente.js";

import bcrypt from "bcrypt";

async function seedDatabase() {
  try {
    console.log("Sincronizando base de datos...");
    await sequelize.sync({ force: true }); // elimina todo y recrea tablas

    // Crear acciones base
    const acciones = await Accion.bulkCreate([
      { nombre: "crear_usuario" },
      { nombre: "editar_usuario" },
      { nombre: "eliminar_usuario" },
      { nombre: "ver_panel_citas" },
      { nombre: "cambiar_estado_cita" },
    ]);
    console.log(`${acciones.length} acciones creadas`);

    // Crear permisos (roles)
    const permisos = await Permiso.bulkCreate([
      { nombre: "Administrador" },
      { nombre: "Cliente" },
    ]);
    console.log(`${permisos.length} permisos creados`);

    // Asociar permisos con acciones
    const adminPermiso = permisos.find(p => p.nombre === "Administrador");
    const empleadoPermiso = permisos.find(p => p.nombre === "Cliente");

    // Relacionar administrador con todas las acciones
    for (const accion of acciones) {
      await PermisoAccion.create({
        permiso_id: adminPermiso.id,
        accion_id: accion.id,
      });
    }

    console.log(`Relaciones entre permisos y acciones creadas`);

    // Crear usuario administrador
    const passwordHash = await bcrypt.hash("administrador", 10);

    await Usuario.create({
      nombre: "Admin",
      apellido: "Principal",
      email: "admin@example.com",
      password: passwordHash,
      permiso_id: adminPermiso.id,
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

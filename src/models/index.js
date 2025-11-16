import { sequelize } from '../config/database.js';
import { Usuario } from "./Usuario.js";
import { Permiso } from "./Permiso.js";
import { Accion } from "./Accion.js";
import { PermisoAccion } from "./PermisoAccion.js";
import { Cita } from "./Cita.js";
import { ObraSocial } from "./ObraSocial.js";
import { Cliente } from './Cliente.js';

// Relaciones
Cliente.hasMany(Cita, { foreignKey: 'usuario_id', onDelete: 'CASCADE'});
Cita.belongsTo(Cliente, { foreignKey: 'usuario_id', onDelete: 'CASCADE'});

ObraSocial.hasMany(Cliente, { foreignKey: 'obra_social_id', onDelete: 'CASCADE'});
Cliente.belongsTo(ObraSocial, { foreignKey: 'obra_social_id', onDelete: 'CASCADE'});

Permiso.belongsToMany(Accion, { through: PermisoAccion, onDelete: 'CASCADE'});
Accion.belongsToMany(Permiso, { through: PermisoAccion, onDelete: 'CASCADE'});

Permiso.hasMany(Usuario, { foreignKey: 'permiso_id', onDelete: 'CASCADE'});
Usuario.belongsTo(Permiso, { foreignKey: 'permiso_id', onDelete: 'CASCADE'});

// Exportar modelos a la DB
export const syncModels = async () => {
    try {
        await sequelize.sync({ alter: true }); // crea/actualiza las tablas
        console.log('Modelos sincronizados correctamente');
    } catch (error) {
        console.error('Error al sincronizar modelos:', error);
    }
};

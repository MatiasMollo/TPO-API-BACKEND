import { sequelize } from '../config/database.js';
import { Usuario } from "./Usuario.js";
import { Permiso } from "./Permiso.js";
import { Accion } from "./Accion.js";
import { PermisoAccion } from "./PermisoAccion.js";
import { Cita } from "./Cita.js";
import { ObraSocial } from "./ObraSocial.js";
import { CitaHistorico } from "./CitaHistorico.js";

// Relaciones
Usuario.hasMany(Cita, { foreignKey: 'usuario_id' });
Cita.belongsTo(Usuario, { foreignKey: 'usuario_id' });

ObraSocial.hasMany(Cita, { foreignKey: 'obra_social_id' });
Cita.belongsTo(ObraSocial, { foreignKey: 'obra_social_id' });

Cita.hasMany(CitaHistorico, { foreignKey: 'cita_id' });
CitaHistorico.belongsTo(Cita, { foreignKey: 'cita_id' });

Permiso.belongsToMany(Accion, { through: PermisoAccion });
Accion.belongsToMany(Permiso, { through: PermisoAccion });

Permiso.hasMany(Usuario, { foreignKey: 'permiso_id' });
Usuario.belongsTo(Permiso, { foreignKey: 'permiso_id' });

// Exportar modelos a la DB
export const syncModels = async () => {
    try {
        await sequelize.sync({ alter: true }); // crea/actualiza las tablas
        console.log('Modelos sincronizados correctamente');
    } catch (error) {
        console.error('Error al sincronizar modelos:', error);
    }
};

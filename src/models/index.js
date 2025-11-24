import { sequelize } from '../config/database.js';
import { Usuario } from "./Usuario.js";
import { Cita } from "./Cita.js";
import { ObraSocial } from "./ObraSocial.js";
import { Cliente } from './Cliente.js';

// Relaciones
Cliente.hasMany(Cita, { foreignKey: 'cliente_id', onDelete: 'CASCADE'});
Cita.belongsTo(Cliente, { as:'cliente', foreignKey: 'cliente_id', onDelete: 'CASCADE'});

ObraSocial.hasMany(Cliente, { as:'cliente', foreignKey: 'obra_social_id', onDelete: 'CASCADE'});
Cliente.belongsTo(ObraSocial, { as:'obraSocial',foreignKey: 'obra_social_id', onDelete: 'CASCADE'});

// Exportar modelos a la DB
export const syncModels = async () => {
    try {
        await sequelize.sync({ alter: true }); // crea/actualiza las tablas
        console.log('Modelos sincronizados correctamente');
    } catch (error) {
        console.error('Error al sincronizar modelos:', error);
    }
};


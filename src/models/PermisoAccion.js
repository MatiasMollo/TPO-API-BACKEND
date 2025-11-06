import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

export const PermisoAccion = sequelize.define('PermisoAccion', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
}, {
    tableName: 'permisos_acciones',
    timestamps: false,
});


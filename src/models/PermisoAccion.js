import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';
import { Permiso } from './Permiso.js';
import { Accion } from './Accion.js';

export const PermisoAccion = sequelize.define('PermisoAccion', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    permiso_id: {type: DataTypes.INTEGER, allowNull: false, references: {
        model: Permiso,
        key: 'id'
    }},
    accion_id: {type: DataTypes.INTEGER, allowNull: false, references: {
        model: Accion,
        key: 'id'
    }}
}, {
    tableName: 'permisos_acciones',
    timestamps: false,
});


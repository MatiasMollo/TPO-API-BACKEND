import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

export const ObraSocial = sequelize.define('ObraSocial', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING, allowNull: false },
}, {
    tableName: 'obras_sociales',
    timestamps: true,
    paranoid: true, // Habilita borrado lógico (softDelete)
    deletedAt: 'deletedAt'
});
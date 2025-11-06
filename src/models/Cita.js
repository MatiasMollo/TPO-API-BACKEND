import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

export const Cita = sequelize.define('Cita', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  fecha: { type: DataTypes.DATE, allowNull: false },
  descripcion: { type: DataTypes.STRING, allowNull: true },
}, {
  tableName: 'citas',
  timestamps: true,
});
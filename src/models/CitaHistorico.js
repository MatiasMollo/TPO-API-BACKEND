import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';


export const CitaHistorico = sequelize.define('CitaHistorico', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  comentario: { type: DataTypes.STRING, allowNull: true },
  fecha_cambio: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
}, {
  tableName: 'citas_historicos',
  timestamps: false,
});

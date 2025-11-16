import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';
import { Cliente } from './Cliente.js';

export const Cita = sequelize.define('Cita', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  fecha: { type: DataTypes.DATEONLY, allowNull: false },
  hora: {type: DataTypes.TIME, allowNull: false},
  descripcion: { type: DataTypes.STRING, allowNull: true },
  estado: {type: DataTypes.ENUM("pendiente","confirmado","cancelado"), allowNull:false, defaultValue:"pendiente"},
  motivo: {type: DataTypes.TEXT, allowNull: true},
  cliente_id: {type:DataTypes.INTEGER, allowNull: false, references: {
    model: Cliente,
    key: 'id'
  }}
}, {
  tableName: 'citas',
  timestamps: true,
});
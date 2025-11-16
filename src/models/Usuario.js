import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
import { Permiso } from "./Permiso.js";

export const Usuario = sequelize.define('Usuario',{
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  nombre: { type: DataTypes.STRING, allowNull: false },
  apellido: { type: DataTypes.STRING, allowNull: false},
  email: {type: DataTypes.STRING, allowNull: false, unique: true},
  password: { type: DataTypes.STRING, allowNull: false },
  permiso_id: {type:DataTypes.INTEGER, allowNull: true, references: {
    model: Permiso,
    key: 'id'
  } }
},
{
    tableName: "usuarios",
    timestamps: false
})


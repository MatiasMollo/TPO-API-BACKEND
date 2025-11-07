import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const Accion = sequelize.define('Accion',{
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    nombre: {type: DataTypes.STRING, allowNull: false},
},
{
    tableName: "acciones",
    timestamps: false
})
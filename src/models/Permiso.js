import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const Permiso = sequelize.define("Permiso",{
    id: {type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
    nombre: {type: DataTypes.STRING, allowNull: false}
},{
    tableName: "permisos",
    timestamps: false
})
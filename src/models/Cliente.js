import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
import { ObraSocial } from "./ObraSocial.js";

export const Cliente = sequelize.define('Cliente', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING, allowNull: false },
    email: {type: DataTypes.STRING, allowNull: false, unique: true},
    telefono: {type: DataTypes.STRING, allowNull: false},
    obra_social_id: {type: DataTypes.INTEGER, allowNull: false, references: {
        model: ObraSocial,
        key: 'id'
    }}
}, {
    tableName: 'clientes',
    timestamps: false
})
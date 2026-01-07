import { sequelize } from "../config/database.js";
import { DataTypes } from "sequelize";

const Estacionamento = sequelize.define('Estacionamento', {
    capacidade: {
        type: DataTypes.INTEGER,
        defaultValue: 50
    }
})

export { Estacionamento }
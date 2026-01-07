import { sequelize } from "../config/database.js";
import { DataTypes } from "sequelize";

const Acesso = sequelize.define('Acesso', {
  id: {
    primaryKey: true,
    autoIncrement: true,
    type: DataTypes.INTEGER
  },
  placa: {
    type: DataTypes.STRING,
    allowNull: false
  },
   estacionamentoId: {
    type: DataTypes.INTEGER,
  },
  entrada: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  saida: {
    type: DataTypes.DATE
  }
});

export { Acesso }
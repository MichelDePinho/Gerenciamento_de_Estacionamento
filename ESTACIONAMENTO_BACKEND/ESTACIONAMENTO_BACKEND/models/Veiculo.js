import { sequelize } from '../config/database.js'
import { DataTypes } from 'sequelize'

const Veiculo = sequelize.define('Veiculo', {
    id: {
        primaryKey: true,
        autoIncrement: true,
        type: DataTypes.INTEGER
    },
    placa: {
        type: DataTypes.STRING,
        unique: true,
    },
    modelo: {
        type: DataTypes.STRING,
    },
    cor: {
        type: DataTypes.STRING,
    },
    nome: {
        type: DataTypes.STRING,
    }
})

export { Veiculo }
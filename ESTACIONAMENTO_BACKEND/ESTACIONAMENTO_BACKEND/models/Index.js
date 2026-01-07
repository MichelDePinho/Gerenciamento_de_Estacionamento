import { sequelize } from "../config/database.js";
import { Usuario } from "./usuario.js";
import { Veiculo } from './Veiculo.js'
import { Estacionamento } from './Estacionamento.js'
import { Acesso } from './Acesso.js'

Usuario.hasMany(Veiculo, { foreignKey: 'usuarioId'})
Veiculo.belongsTo(Usuario, { foreignKey: 'usuarioId'})

Veiculo.hasMany(Acesso, { foreignKey: 'veiculoId'})
Acesso.belongsTo(Veiculo, { foreignKey: 'veiculoId'})

Estacionamento.hasMany(Acesso, { foreignKey: 'estacionamentoId'})
Acesso.belongsTo(Estacionamento, { foreignKey: 'estacionamentoId'})

export { sequelize, Usuario, Veiculo, Acesso, Estacionamento }
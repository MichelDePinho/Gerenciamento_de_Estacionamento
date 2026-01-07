import { Sequelize } from 'sequelize'

const sequelize = new Sequelize(process.env.BANCO_DE_DADOS)

try{
    await sequelize.authenticate()
    console.log('Conectado ao banco de dados')
}catch(erro){
    console.log('Erro na conexao ao banco de dados')
}

export { sequelize }
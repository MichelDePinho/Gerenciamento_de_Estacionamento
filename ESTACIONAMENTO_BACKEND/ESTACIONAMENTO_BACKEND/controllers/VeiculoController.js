import { Veiculo } from "../models/Veiculo.js";

const listarVeiculos = async (req, res) => {
    try{
        const veiculos = await Veiculo.findAll()
        res.json(veiculos)
    }catch(erro){
        res.status(500).json({ erro: 'Erro ao listar veiculos'})
    }
}

const cadastrarVeiculos = async (req, res) => {
    const { placa, modelo, cor, nome} = req.body

    try{
        const veiculo = await Veiculo.create({ placa, modelo, cor, nome})
            res.status(201).json(veiculo)
    }catch(erro){
        res.status(500).json({ erro: 'Erro ao cadastar veiculo'})
    }
}

export { listarVeiculos, cadastrarVeiculos }
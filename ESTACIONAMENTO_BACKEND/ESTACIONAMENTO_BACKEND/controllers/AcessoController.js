import { Acesso } from "../models/Acesso.js";
import { Veiculo } from "../models/Veiculo.js";

const registrarEntrada = async (req, res) => {
  try {
    const { placa } = req.body;
    if (!placa) return res.status(400).json({ erro: 'Placa é obrigatória.' });

    const veiculo = await Veiculo.findOne({ where: { placa } });
    if (!veiculo) return res.status(400).json({ erro: 'Placa não autorizada.' });

    const acessoExistente = await Acesso.findOne({ where: { placa, saida: null } });
    if (acessoExistente) return res.status(400).json({ erro: 'Veículo já no estacionamento.' });

    const novoAcesso = await Acesso.create({ placa, entrada: new Date() });

    return res.status(201).json(novoAcesso);
  } catch (erro) {
    console.error('Erro ao registrar entrada:', erro);
    return res.status(500).json({ erro: 'Erro interno ao registrar entrada.' });
  }
};

const registrarSaida = async (req, res) => {
  try {
    const { id } = req.params;
    const acesso = await Acesso.findByPk(id);
    if (!acesso || acesso.saida) return res.status(404).json({ erro: 'Acesso não encontrado ou já finalizado' });

    acesso.saida = new Date();
    await acesso.save();

    res.status(200).json(acesso);
  } catch (erro) {
    console.error('Erro ao registrar saída:', erro);
    res.status(500).json({ erro: 'Erro ao registrar saída' });
  }
};

const listarAcessosAtivos = async (req, res) => {
  try {
    const acessos = await Acesso.findAll({
      where: { saida: null },
      order: [['entrada', 'DESC']]
    });
    res.status(200).json(acessos);
  } catch (erro) {
    console.error('Erro ao buscar acessos ativos:', erro);
    res.status(500).json({ erro: 'Erro ao buscar acessos ativos' });
  }
};

const listarAcessos = async (req, res) => {
  try {
    const acessos = await Acesso.findAll({
      order: [['entrada', 'DESC']]
    });
    res.status(200).json(acessos);
  } catch (erro) {
    console.error('Erro ao buscar acessos:', erro);
    res.status(500).json({ erro: 'Erro ao buscar acessos' });
  }
};

export { listarAcessosAtivos, registrarEntrada, registrarSaida, listarAcessos };

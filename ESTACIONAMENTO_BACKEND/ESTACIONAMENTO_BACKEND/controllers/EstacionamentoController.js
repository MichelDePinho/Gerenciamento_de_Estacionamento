import { Estacionamento } from "../models/Estacionamento.js";
import { Acesso } from "../models/Acesso.js";

const getEstacionamentoInfo = async (req, res) => {
  try {
    const est = await Estacionamento.findOne();
    const ocupados = await Acesso.count({ where: { saida: null } });

    res.json({
      capacidade: est ? est.capacidade : 0,
      ocupados,
      disponiveis: est ? est.capacidade - ocupados : 0
    });
  } catch (erro) {
    res.status(500).json({ erro: "Erro ao buscar informações do estacionamento" });
  }
};

export { getEstacionamentoInfo };

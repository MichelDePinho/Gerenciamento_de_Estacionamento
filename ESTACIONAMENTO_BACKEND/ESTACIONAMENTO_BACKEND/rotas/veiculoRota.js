import { Router } from "express";
import { verificarToken } from "../middlewares/autenticarMiddleware.js";
import { listarVeiculos, cadastrarVeiculos } from "../controllers/VeiculoController.js";

const routerVeiculo = Router()

routerVeiculo.get('/veiculos', verificarToken, listarVeiculos)
routerVeiculo.post('/veiculos', verificarToken, cadastrarVeiculos)

export { routerVeiculo }
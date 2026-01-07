import { Router } from "express";
import { verificarToken } from "../middlewares/autenticarMiddleware.js";
import { getEstacionamentoInfo } from "../controllers/EstacionamentoController.js";


const routerEstacionamento = Router();

routerEstacionamento.get('/estacionamento', getEstacionamentoInfo);



export { routerEstacionamento }
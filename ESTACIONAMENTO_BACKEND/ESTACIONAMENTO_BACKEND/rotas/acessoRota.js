import { Router } from "express";
import { verificarToken } from "../middlewares/autenticarMiddleware.js";
import { listarAcessosAtivos, registrarEntrada , registrarSaida, listarAcessos} from "../controllers/AcessoController.js";

const routerAcesso = Router()

routerAcesso.get('/acessos/ativos',verificarToken, listarAcessosAtivos);
routerAcesso.get('/acessos/acessos',verificarToken, listarAcessos);
routerAcesso.post('/acessos/entrada', verificarToken, registrarEntrada )
routerAcesso.put('/acessos/saida/:id', verificarToken, registrarSaida)

export { routerAcesso }
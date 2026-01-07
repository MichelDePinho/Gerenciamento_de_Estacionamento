import { Router } from "express";
import { cadastrarUsuario } from "../controllers/UsuarioController.js";

const routerUsuario = Router()

routerUsuario.post('/usuarios', cadastrarUsuario)

export { routerUsuario }
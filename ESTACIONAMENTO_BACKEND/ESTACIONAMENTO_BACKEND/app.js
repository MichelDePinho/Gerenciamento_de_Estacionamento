import express from 'express'
import { routerUsuario } from './rotas/usuarioRota.js'
import { routerAcesso } from './rotas/acessoRota.js'
import { routerAutenticar } from './rotas/autenticarRota.js'
import { routerVeiculo } from './rotas/veiculoRota.js'
import { routerEstacionamento } from './rotas/estacionamentoRota.js'
import cors from 'cors'

const app = express()

app.use(cors())
app.use(express.json())
app.use(routerUsuario)
app.use(routerAcesso)
app.use(routerAutenticar)
app.use(routerVeiculo)
app.use(routerEstacionamento)

export default app;


import { Router } from 'express'
import { login } from '../controllers/AutenticarController.js'

const routerAutenticar = Router()

routerAutenticar.post('/autenticar/login', login)

export { routerAutenticar }
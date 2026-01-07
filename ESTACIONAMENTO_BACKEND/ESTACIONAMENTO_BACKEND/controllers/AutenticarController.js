import { Usuario } from '../models/usuario.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const login = async (req, res) => {
    const { email, senha } = req.body

    try{
        const usuario = await Usuario.findOne({ where: {email}})
        if(!usuario){
            return res.status(404).json({erro: 'Usuario nao encontrado'})
        }

        const senhaCorreta = await bcrypt.compare(senha, usuario.senha)
        if(!senhaCorreta){
            return res.status(404).json({ erro: 'Senha Incorreta'})
        }
        
        const token = jwt.sign(
            { id: usuario.id, email: usuario.email},
            process.env.JWT_SECRETO,
            { expiresIn: '1d'}
        )
        res.json({ token })
    }catch(erro){
        res.status(500).json({ erro: 'Erro ao autenticar'})

    }
}

export { login }
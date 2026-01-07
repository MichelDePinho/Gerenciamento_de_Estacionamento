import { Usuario } from "../models/usuario.js";
import bcrypt from 'bcrypt'

const cadastrarUsuario = async (req, res) => { 
    const { nome, email, senha } = req.body
    
    try{
        const usuarioExistente = await Usuario.findOne({ where: {email}})
            if(usuarioExistente){
                return res.status(400).json({ erro: 'Email ja cadastrado'})
            }
        const senhaCriptografada = await bcrypt.hash(senha, 10)

        const usuario = await Usuario.create({
            nome, 
            email,
            senha: senhaCriptografada
        })
        res.status(201).json({ mensagem: 'Usuario criado com sucesso'})
    }catch(erro){
        res.status(500).json({ erro: 'Erro ao cadastrar usuario'})
    }
}

export { cadastrarUsuario }
import jwt from 'jsonwebtoken'

const verificarToken = (req, res, next) => {
    const autenticarHeader = req.headers.authorization

    if (!autenticarHeader) {
        return res.status(401).json({ erro: 'Token nao fornecido' })
    }

    const token = autenticarHeader.split(' ')[1]

    try {
        const decodificado = jwt.verify(token, process.env.JWT_SECRETO)
        req.usuarioId = decodificado.id
        next()
    } catch (erro) {
        return res.status(403).json({ erro: 'Token invalido ou expirado' })
    }
}

export { verificarToken }
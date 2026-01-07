import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './CadastroUsuario.css'

function CadastroUsuario() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [confirmaSenha, setConfirmaSenha] = useState('')
  const [erro, setErro] = useState('')
  const [sucesso, setSucesso] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErro('')
    setSucesso('')

    if (senha !== confirmaSenha) {
      setErro('As senhas não coincidem')
      return
    }

    try {
      const response = await fetch('http://localhost:3000/usuarios', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email, senha }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || 'Erro ao cadastrar usuário')
      }

      setSucesso('Usuário cadastrado com sucesso! Você será redirecionado para o login...')
      setTimeout(() => navigate('/login'), 2500)
    } catch (error) {
      setErro(error.message)
    }
  }

  return (
    <div className="cadastro-container">
      <h1>Cadastro de Usuário</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Confirme a senha"
          value={confirmaSenha}
          onChange={(e) => setConfirmaSenha(e.target.value)}
          required
        />
        {erro && <p className="erro">{erro}</p>}
        {sucesso && <p className="sucesso">{sucesso}</p>}
        <button type="submit">Cadastrar</button>
      </form>
      <p className="login-link">
        Já tem uma conta?{' '}
        <button
          className="link-btn"
          onClick={() => navigate('/login')}
          type="button"
        >
          Faça login aqui
        </button>
      </p>
    </div>
  )
}

export default CadastroUsuario

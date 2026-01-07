import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAutenticar } from '../../contexts/Autenticar'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const { login } = useAutenticar()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErro('')

    try {
      const response = await fetch('http://localhost:3000/autenticar/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || 'Email ou senha incorretos')
      }

      const data = await response.json()
      login(data.token)
      navigate('/home')
    } catch (error) {
      setErro(error.message)
    }
  }

  return (
    <div className="login-container">
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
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
        {erro && <p className="erro">{erro}</p>}
        <button type="submit">Entrar</button>
      </form>
      <p className="cadastro-link">
        Não tem uma conta?{' '}
        <button
          type="button"
          className="link-btn"
          onClick={() => navigate('/cadastro-usuario')}
        >
          Cadastre-se aqui
        </button>
      </p>
    </div>
  )
}

export default Login

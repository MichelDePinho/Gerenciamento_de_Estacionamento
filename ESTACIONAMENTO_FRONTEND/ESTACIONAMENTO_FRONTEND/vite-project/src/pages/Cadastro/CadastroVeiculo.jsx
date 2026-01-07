import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../services/api'
import './CadastroVeiculo.css'

export default function CadastroVeiculo() {
  const [placa, setPlaca] = useState('')
  const [cor, setCor] = useState('')
  const [nome, setNome] = useState('')
  const [modelo, setModelo] = useState('')
  const [mensagem, setMensagem] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMensagem('')
    try {
      await api.post('/veiculos', { placa, modelo, cor, nome })
      setMensagem('Veículo cadastrado com sucesso!')
      setPlaca('')
      setModelo('')
      setCor('')
      setNome('')
      setTimeout(() => {
        navigate('/home');
      }, 1500);

    } catch (error) {
      setMensagem(error.response?.data?.message || 'Erro ao cadastrar veículo')
    }
  }

  return (
    <div className="cadastro-veiculo-container">
      <h2>Cadastro de Veículo</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Placa"
          value={placa}
          onChange={e => setPlaca(e.target.value.toUpperCase())}
          required
        />
        <input
          type="text"
          placeholder="Modelo"
          value={modelo}
          onChange={e => setModelo(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Cor"
          value={cor}
          onChange={e => setCor(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Proprietario"
          value={nome}
          onChange={e => setNome(e.target.value)}
          required
        />
        <button type="submit">Cadastrar</button>
      </form>
      {mensagem && <p>{mensagem}</p>}
      <a
        type="button"
        className="voltar-home-btn"
        onClick={() => navigate('/home')}
      >
        Voltar para página Home
      </a>
    </div>
  )
}

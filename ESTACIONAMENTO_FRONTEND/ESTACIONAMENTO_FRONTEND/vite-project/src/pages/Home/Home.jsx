import { useNavigate } from 'react-router-dom'
import { FaCar, FaListUl, FaSignInAlt, FaChartBar, FaParking } from 'react-icons/fa'
import './Home.css'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="home-container">
      <h1>Bem-vindo ao Sistema de Estacionamento</h1>
      <p>Escolha uma opção abaixo para começar:</p>

      <div className="menu-grid">
        <div className="menu-card" onClick={() => navigate('/cadastro-veiculo')}>
          <FaCar size={32} className="menu-icon" />
          <span>Cadastro de Veículos</span>
        </div>

        <div className="menu-card" onClick={() => navigate('/listar-veiculos')}>
          <FaListUl size={32} className="menu-icon" />
          <span>Listar Veículos</span>
        </div>

        <div className="menu-card" onClick={() => navigate('/registro-acesso')}>
          <FaSignInAlt size={32} className="menu-icon" />
          <span>Registro de Acesso</span>
        </div>

        <div className="menu-card" onClick={() => navigate('/relatorios')}>
          <FaChartBar size={32} className="menu-icon" />
          <span>Relatórios</span>
        </div>

        <div className="menu-card" onClick={() => navigate('/estacionamento')}>
          <FaParking size={32} className="menu-icon" />
          <span>Estacionamento</span>
        </div>
      </div>
    </div>
  )
}

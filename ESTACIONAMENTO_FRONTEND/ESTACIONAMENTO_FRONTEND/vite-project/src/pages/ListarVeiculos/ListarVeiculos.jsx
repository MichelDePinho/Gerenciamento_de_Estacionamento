import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import './ListarVeiculos.css'

export default function ListarVeiculos() {
  const [veiculos, setVeiculos] = useState([]);
  const [erro, setErro] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchVeiculos() {
      try {
        const response = await api.get('/veiculos');
        setVeiculos(response.data);
      } catch (error) {
        setErro('Erro ao carregar veículos');
      }
    }
    fetchVeiculos();
  }, []);

  return (
    <div className="listar-veiculos-container">
      <h2>Lista de Veículos</h2>
      {erro && <p>{erro}</p>}
      <ul>
        {veiculos.map(v => (
          <li key={v.id}>{v.placa} - {v.modelo} - {v.nome}</li>
        ))}
      </ul>
      
      <a
        className="voltar-btn"
        onClick={() => navigate('/home')}
      >
        Voltar para página Home
      </a>
    </div>
  )
}

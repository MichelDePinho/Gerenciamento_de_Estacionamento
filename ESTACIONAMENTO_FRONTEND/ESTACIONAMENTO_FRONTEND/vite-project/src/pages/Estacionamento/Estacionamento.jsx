import { useEffect, useState } from 'react';
import axios from 'axios';
import './Estacionamento.css';
import { useNavigate } from 'react-router-dom';

const API = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
  },
});

export default function Estacionamento() {
  const [capacidade] = useState(50);
  const [acessos, setAcessos] = useState([]);
  const navigate = useNavigate();

  const fetchDados = async () => {
    try {
      const resAcessos = await API.get('/acessos/ativos');
      setAcessos(resAcessos.data);
    } catch (err) {
      console.error("Erro ao carregar dados do estacionamento", err);
    }
  };

  useEffect(() => {
    fetchDados();
  }, []);

  const vagasOcupadas = acessos.length;
  const vagasDisponiveis = capacidade - vagasOcupadas;

  return (
    <div className="estacionamento-container">
      <h2>Status do Estacionamento</h2>

      <div className="info-box">
        <p>
          <strong>Capacidade Total:</strong> {capacidade}
        </p>
        <p><strong>Vagas Ocupadas:</strong> {vagasOcupadas}</p>
        <p><strong>Vagas Disponíveis:</strong> {vagasDisponiveis}</p>
      </div>

      <h3>Veículos Estacionados</h3>
      {acessos.length === 0 ? (
        <p>Nenhum veículo estacionado.</p>
      ) : (
        <ul className="lista-veiculos">
          {acessos.map(acesso => (
            <li key={acesso.id}>
              <strong>{acesso.placa}</strong> - Entrada: {new Date(acesso.entrada).toLocaleString()}
            </li>
          ))}
        </ul>
      )}

      <button className="voltar-btn" onClick={() => navigate('/home')}>Voltar</button>
    </div>
  );
}

import { useEffect, useState } from 'react';
import api from '../../services/api';
import './Relatorios.css';
import { useNavigate } from 'react-router-dom';

export default function Relatorios() {
  const [relatorios, setRelatorios] = useState([]);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function fetchRelatorios() {
      try {
        const response = await api.get('/acessos/acessos'); // ou outro endpoint específico
        setRelatorios(response.data);
      } catch {
        setErro('Erro ao carregar relatórios');
      }
    }
    fetchRelatorios();
  }, []);

   const navigate = useNavigate();

  return (
    <div className="relatorios-container">
      <h2 className="relatorios-title">Relatórios de Acessos</h2>
      {erro && <p className="relatorios-erro">{erro}</p>}
      <ul className="relatorios-lista">
        {relatorios.map(r => (
          <li className="relatorios-item" key={r.id}>
            <span className="relatorios-placa">{r.placa}</span>
            <span className="relatorios-entrada">Entrada: {new Date(r.entrada).toLocaleString()}</span>
            <span className="relatorios-saida">Saída: {r.saida ? new Date(r.saida).toLocaleString() : 'Ativo'}</span>
          </li>
        ))}
      </ul>
        <a
        className="voltar-btn"
        onClick={() => navigate('/home')}
      >
        Voltar para página Home
      </a>
    </div>
  );
}

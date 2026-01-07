import { useEffect, useState } from 'react';
import axios from 'axios';
import './RegistroAcesso.css';
import { useNavigate } from 'react-router-dom';

const API = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
  },
});


export default function RegistroAcesso() {
  const [acessos, setAcessos] = useState([]);
  const [placa, setPlaca] = useState('');
  const [erro, setErro] = useState('');

  const fetchAcessos = async () => {
    try {
      const res = await API.get('/acessos/ativos');
      setAcessos(res.data);
    } catch {
      setErro('Erro ao buscar acessos ativos');
    }
  };

  const registrarEntrada = async () => {
    if (!placa.trim()) return alert('Digite uma placa válida');
    try {
      await API.post('/acessos/entrada', { placa });
      setPlaca('');
      fetchAcessos();
    } catch (e) {
      alert(e.response?.data?.erro || 'Erro ao registrar entrada');
    }
  };

  const registrarSaida = async (id) => {
    try {
      await API.put(`/acessos/saida/${id}`);
      fetchAcessos();
    } catch {
      alert('Erro ao registrar saída');
    }
  };

  useEffect(() => {
    fetchAcessos();
  }, []);

  const navigate = useNavigate();

  return (
    <div className="registro-acesso-container">
      <h2>Acessos Ativos</h2>
      <input
        placeholder="Placa"
        value={placa}
        onChange={(e) => setPlaca(e.target.value.toUpperCase())}
      />
      <button onClick={registrarEntrada}>Registrar Entrada</button>

      {erro && <p className="erro">{erro}</p>}

      <ul>
        {acessos.length === 0 && <li>Nenhum acesso ativo.</li>}
        {acessos.map((acesso) => (
          <li key={acesso.id}>
            {acesso.placa} - Entrada: {new Date(acesso.entrada).toLocaleString()}
            <button onClick={() => registrarSaida(acesso.id)}>Registrar Saída</button>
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

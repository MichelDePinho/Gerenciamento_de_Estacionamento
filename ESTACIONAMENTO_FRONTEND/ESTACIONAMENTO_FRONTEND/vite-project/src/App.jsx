import { Routes, Route, Navigate } from 'react-router-dom'

import Login from './pages/Login/Login.jsx'
import Home from './pages/Home/Home.jsx'
import CadastroVeiculo from './pages/Cadastro/CadastroVeiculo.jsx'
import ListarVeiculos from './pages/ListarVeiculos/ListarVeiculos.jsx'
import RegistroAcesso from './pages/RegistroAcesso/RegistroAcesso.jsx'
import Relatorios from './pages/Relatorios/Relatorios.jsx'
import CadastroUsuario from './pages/CadastroUsuario/CadastroUsuario.jsx'
import Estacionamento from './pages/Estacionamento/Estacionamento.jsx'

function App(){

  return(
    <Routes>
      <Route path='/' element={<Navigate to='/login' replace/>} />

      <Route path="/cadastro-usuario" element={<CadastroUsuario />} />
      <Route path='/login' element={<Login/>} />
      <Route path='/home' element={<Home/>} />
      <Route path='/cadastro-veiculo' element={<CadastroVeiculo/>} />
      <Route path='/listar-veiculos' element={<ListarVeiculos/>} />
      <Route path='/registro-acesso' element={<RegistroAcesso/>} />
      <Route path='/relatorios' element={<Relatorios/>} />
      <Route path='/estacionamento' element={<Estacionamento/>} />

      <Route path='*' element={<h1>404 - Pagina nao encontrada</h1>} />
    </Routes>
  )
}

export default App
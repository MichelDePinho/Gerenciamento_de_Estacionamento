import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom'

const AutenticarContexto = createContext()

const AutenticarProvedor = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem('token') || null)
    const navigate = useNavigate()

    const login = (token) => {
        localStorage.setItem('token', token)
        setToken(token)
        navigate('/home')
    }

    const logout = () => {
        localStorage.removeItem('token')
        setToken(null)
        navigate('/login')
    }

    const autenticado = !!token

    return( 
        <AutenticarContexto.Provider value={{ token, login, logout, autenticado }}>
            {children}
        </AutenticarContexto.Provider>
    )
}

const useAutenticar = () => useContext(AutenticarContexto)

export { AutenticarProvedor, useAutenticar }
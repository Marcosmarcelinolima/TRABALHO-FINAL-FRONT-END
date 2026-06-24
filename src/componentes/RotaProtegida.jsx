import { Navigate } from 'react-router-dom'
import { useUsuario } from '../contexto/UsuarioContext'

// Garante que as telas internas só sejam acessadas após o login,
// redirecionando para /login quando não há usuário no Context.
export default function RotaProtegida({ children }) {
  const { usuario } = useUsuario()

  if (!usuario) {
    return <Navigate to="/login" replace />
  }

  return children
}

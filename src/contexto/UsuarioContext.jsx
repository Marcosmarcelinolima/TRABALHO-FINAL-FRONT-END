import { createContext, useContext, useState } from 'react'

// Context API: compartilha os dados do usuário logado entre as telas
// (BarraLateral, Dashboard, Perfil) sem precisar passar props manualmente.

const UsuarioContext = createContext(null)

export function UsuarioProvider({ children }) {
  const [usuario, setUsuarioState] = useState(null)

  function setUsuario(dados) {
    setUsuarioState((atual) => ({ ...atual, ...dados }))
  }

  function logout() {
    setUsuarioState(null)
  }

  return (
    <UsuarioContext.Provider value={{ usuario, setUsuario, logout }}>
      {children}
    </UsuarioContext.Provider>
  )
}

export function useUsuario() {
  const context = useContext(UsuarioContext)
  if (!context) {
    throw new Error('useUsuario precisa ser usado dentro de um UsuarioProvider')
  }
  return context
}

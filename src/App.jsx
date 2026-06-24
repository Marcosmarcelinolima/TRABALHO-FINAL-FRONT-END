import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './index.css'
import { UsuarioProvider } from './contexto/UsuarioContext'
import RotaProtegida from './componentes/RotaProtegida'

import LoginPage from './paginas/LoginPage'
import RecuperarSenhaPage from './paginas/RecuperarSenhaPage'
import NovaSenhaPage from './paginas/NovaSenhaPage'
import CadastroPage from './paginas/CadastroPage'
import CadastroDadosPage from './paginas/CadastroDadosPage'
import FimCadastroPage from './paginas/FimCadastroPage'
import DashboardPage from './paginas/DashboardPage'
import DisciplinasPage from './paginas/DisciplinasPage'
import PerfilPage from './paginas/PerfilPage'
import TutorIAPage from './paginas/TutorIAPage'

function App() {
  return (
    <BrowserRouter>
      <UsuarioProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/recuperar-senha" element={<RecuperarSenhaPage />} />
          <Route path="/nova-senha" element={<NovaSenhaPage />} />
          <Route path="/cadastro" element={<CadastroPage />} />
          <Route path="/cadastro/dados" element={<CadastroDadosPage />} />
          <Route path="/cadastro-finalizado" element={<FimCadastroPage />} />

          <Route
            path="/dashboard"
            element={
              <RotaProtegida>
                <DashboardPage />
              </RotaProtegida>
            }
          />
          <Route
            path="/disciplinas"
            element={
              <RotaProtegida>
                <DisciplinasPage />
              </RotaProtegida>
            }
          />
          <Route
            path="/perfil"
            element={
              <RotaProtegida>
                <PerfilPage />
              </RotaProtegida>
            }
          />
          <Route
            path="/tutoria"
            element={
              <RotaProtegida>
                <TutorIAPage />
              </RotaProtegida>
            }
          />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </UsuarioProvider>
    </BrowserRouter>
  )
}

export default App

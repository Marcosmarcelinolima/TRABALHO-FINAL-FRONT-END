import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  BookOpen,
  UserRound,
  Sparkles,
  LogOut,
  Lightbulb,
} from 'lucide-react'
import { useUsuario } from '../contexto/UsuarioContext'

const ITENS = [
  { to: '/dashboard', rotulo: 'Painel', Icone: LayoutDashboard },
  { to: '/disciplinas', rotulo: 'Disciplinas', Icone: BookOpen },
  { to: '/tutoria', rotulo: 'TutorIA', Icone: Sparkles },
  { to: '/perfil', rotulo: 'Perfil', Icone: UserRound },
]

function obterIniciais(nome = '') {
  const partes = nome.trim().split(' ').filter(Boolean)
  if (partes.length === 0) return 'AL'
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase()
  return `${partes[0][0]}${partes[partes.length - 1][0]}`.toUpperCase()
}

export default function BarraLateral() {
  const { usuario, logout } = useUsuario()
  const navigate = useNavigate()

  function handleSair() {
    logout()
    navigate('/login')
  }

  return (
    <aside className="barra-lateral">
      <div className="barra-lateral__marca">
        <span className="barra-lateral__marca-icone">
          <Lightbulb size={18} strokeWidth={2} />
        </span>
        <div>
          <strong>Academia</strong>
          <span>Portal do aluno</span>
        </div>
      </div>

      <nav className="barra-lateral__nav">
        {ITENS.map(({ to, rotulo, Icone }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `barra-lateral__item ${isActive ? 'barra-lateral__item--ativo' : ''}`
            }
          >
            <Icone size={18} strokeWidth={2} />
            <span>{rotulo}</span>
          </NavLink>
        ))}
      </nav>

      <div className="barra-lateral__rodape">
        <div className="barra-lateral__perfil">
          <span className="barra-lateral__avatar">{obterIniciais(usuario?.nome)}</span>
          <div className="barra-lateral__perfil-texto">
            <strong>{usuario?.nome || 'Aluno'}</strong>
            <span>{usuario?.email || ''}</span>
          </div>
        </div>

        <button className="barra-lateral__sair" onClick={handleSair} type="button">
          <LogOut size={17} strokeWidth={2} />
          <span>Sair</span>
        </button>
      </div>
    </aside>
  )
}

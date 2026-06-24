import { Link } from 'react-router-dom'
import { Mail, CreditCard, GraduationCap, KeyRound } from 'lucide-react'
import EstruturaPagina from '../componentes/EstruturaPagina'
import Cabecalho from '../componentes/Cabecalho'
import Cartao from '../componentes/Cartao'
import Botao from '../componentes/Botao'
import { useUsuario } from '../contexto/UsuarioContext'

function obterIniciais(nome = '') {
  const partes = nome.trim().split(' ').filter(Boolean)
  if (partes.length === 0) return 'AL'
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase()
  return `${partes[0][0]}${partes[partes.length - 1][0]}`.toUpperCase()
}

export default function PerfilPage() {
  // Os dados vêm do Context API — o mesmo objeto `usuario` exibido
  // na BarraLateral e no Dashboard, sem prop drilling.
  const { usuario } = useUsuario()

  const campos = [
    { rotulo: 'E-mail', valor: usuario?.email, Icone: Mail },
    { rotulo: 'Matrícula', valor: usuario?.matricula || '2026A-0451', Icone: CreditCard },
    { rotulo: 'Curso', valor: 'Engenharia de Software', Icone: GraduationCap },
  ]

  return (
    <EstruturaPagina>
      <Cabecalho titulo="Perfil" subtitulo="Suas informações dentro do portal acadêmico" />

      <Cartao className="perfil-card">
        <div className="perfil-card__topo">
          <span className="perfil-card__avatar">{obterIniciais(usuario?.nome)}</span>
          <div>
            <h2>{usuario?.nome || 'Aluno'}</h2>
            <span>@{usuario?.login || 'aluno'}</span>
          </div>
        </div>

        <div className="perfil-card__lista">
          {campos.map(({ rotulo, valor, Icone }) => (
            <div className="perfil-card__item" key={rotulo}>
              <Icone size={18} strokeWidth={2} />
              <div>
                <span>{rotulo}</span>
                <strong>{valor}</strong>
              </div>
            </div>
          ))}
        </div>

        <Link to="/nova-senha">
          <Botao variant="secondary" icon={<KeyRound size={16} strokeWidth={2} />}>
            Alterar senha
          </Botao>
        </Link>
      </Cartao>
    </EstruturaPagina>
  )
}

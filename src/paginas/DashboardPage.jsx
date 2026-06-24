import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Github, Clock3, ListChecks, Sparkles } from 'lucide-react'
import EstruturaPagina from '../componentes/EstruturaPagina'
import Cabecalho from '../componentes/Cabecalho'
import Cartao from '../componentes/Cartao'
import CartaoEstatistica from '../componentes/CartaoEstatistica'
import Carregando from '../componentes/Carregando'
import AvisoErro from '../componentes/AvisoErro'
import { useUsuario } from '../contexto/UsuarioContext'
import { buscarUsuarioGitHub } from '../servicos/githubService'
import { disciplinas } from '../dados/disciplinas'

function saudacaoAtual() {
  const hora = new Date().getHours()
  if (hora >= 5 && hora < 12) return 'Bom dia'
  if (hora >= 12 && hora < 18) return 'Boa tarde'
  return 'Boa noite'
}

function dataFormatada() {
  return new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

const estatisticas = [
  { icone: <Clock3 size={18} strokeWidth={2} />, valor: '12h 45m', rotulo: 'Tempo de estudo', descricao: 'Esta semana' },
  { icone: <ListChecks size={18} strokeWidth={2} />, valor: '2', rotulo: 'Tarefas pendentes', descricao: '' },
  { icone: <Sparkles size={18} strokeWidth={2} />, valor: '8', rotulo: 'Conversas com a TutorIA', descricao: 'Tópicos ativos' },
]

export default function DashboardPage() {
  const { usuario } = useUsuario()
  const disciplinasEmAndamento = disciplinas.filter((d) => d.status !== 'Concluída').slice(0, 2)

  return (
    <EstruturaPagina>
      <Cabecalho
        titulo={`${saudacaoAtual()}, ${usuario?.nome || 'aluno'}`}
        subtitulo={dataFormatada()}
      />

      <div className="grid-dashboard">
        <Cartao eyebrow="Em andamento" titulo="Suas disciplinas" className="grid-dashboard__cursos">
          <div className="lista-cursos">
            {disciplinasEmAndamento.map((curso) => (
              <div className="lista-cursos__item" key={curso.id}>
                <div>
                  <span className="lista-cursos__badge">{curso.status}</span>
                  <h4>{curso.nome}</h4>
                  <p>{curso.resumo}</p>
                </div>
                <div className="lista-cursos__progresso">
                  <div className="lista-cursos__progresso-barra">
                    <div style={{ width: `${curso.progresso}%` }} />
                  </div>
                  <span>{curso.progresso}%</span>
                </div>
              </div>
            ))}
          </div>
          <Link to="/disciplinas" className="link-discreto">
            Ver todas as disciplinas →
          </Link>
        </Cartao>

        <PerfilGitHubCard login={usuario?.login} />
      </div>

      <div className="grid-stats">
        {estatisticas.map((stat, i) => (
          <CartaoEstatistica key={i} {...stat} />
        ))}
      </div>
    </EstruturaPagina>
  )
}

// Cartao isolado: busca o perfil público do GitHub e trata os três estados
// (carregando / erro / dados) sem travar o restante do Dashboard.
function PerfilGitHubCard({ login }) {
  const [dados, setDados] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    let ativo = true

    async function carregar() {
      setCarregando(true)
      setErro('')
      try {
        const resultado = await buscarUsuarioGitHub(login)
        if (ativo) setDados(resultado)
      } catch (err) {
        if (ativo) setErro(err.message)
      } finally {
        if (ativo) setCarregando(false)
      }
    }

    if (login) carregar()

    return () => {
      ativo = false
    }
  }, [login])

  return (
    <Cartao eyebrow="Integração externa" titulo="Perfil GitHub" className="grid-dashboard__github">
      {carregando && <Carregando texto="Consultando o GitHub..." />}

      {!carregando && erro && <AvisoErro mensagem={erro} />}

      {!carregando && !erro && dados && (
        <div className="perfil-github">
          <img src={dados.avatar_url} alt={dados.name || dados.login} />
          <div>
            <strong>{dados.name || dados.login}</strong>
            <span>@{dados.login}</span>
            <a href={dados.html_url} target="_blank" rel="noreferrer" className="link-discreto">
              <Github size={14} strokeWidth={2} /> Ver perfil
            </a>
          </div>
        </div>
      )}
    </Cartao>
  )
}

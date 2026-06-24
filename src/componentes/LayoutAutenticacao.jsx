import { Lightbulb } from 'lucide-react'

// Layout compartilhado pelas telas de autenticação (Login, Cadastro, Recuperar/Nova senha).
// É um componente "container": recebe a citação do painel esquerdo via props
// e o formulário da tela via children.

export default function LayoutAutenticacao({ frase, autor, children }) {
  return (
    <div className="tela-auth">
      <aside className="tela-auth__painel">
        <div className="tela-auth__glow" aria-hidden="true" />
        <div className="tela-auth__constelacao" aria-hidden="true" />

        <div className="tela-auth__marca">
          <span className="tela-auth__marca-icone">
            <Lightbulb size={18} strokeWidth={2} />
          </span>
          <span>Academia</span>
        </div>

        <blockquote className="tela-auth__citacao">
          <p>{frase}</p>
          {autor && <cite>{autor}</cite>}
        </blockquote>
      </aside>

      <main className="tela-auth__conteudo">
        <div className="tela-auth__cartao">{children}</div>
      </main>
    </div>
  )
}

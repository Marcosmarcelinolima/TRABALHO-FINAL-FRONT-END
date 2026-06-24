import { Link, useLocation } from 'react-router-dom'
import { PartyPopper } from 'lucide-react'
import LayoutAutenticacao from '../componentes/LayoutAutenticacao'
import Botao from '../componentes/Botao'

export default function FimCadastroPage() {
  const location = useLocation()
  const nome = location.state?.nome

  return (
    <LayoutAutenticacao
      frase="O começo é sempre a parte mais importante do trabalho."
      autor="Platão"
    >
      <div className="tela-auth__sucesso">
        <span className="tela-auth__sucesso-icone">
          <PartyPopper size={26} strokeWidth={2} />
        </span>
        <h1 className="tela-auth__titulo">Cadastro concluído!</h1>
        <p className="tela-auth__subtitulo">
          {nome ? `Bem-vindo, ${nome}! ` : ''}
          Sua conta foi criada com sucesso. Faça login para acessar seu painel
          acadêmico.
        </p>

        <Link to="/login">
          <Botao fullWidth>Ir para o login</Botao>
        </Link>
      </div>
    </LayoutAutenticacao>
  )
}

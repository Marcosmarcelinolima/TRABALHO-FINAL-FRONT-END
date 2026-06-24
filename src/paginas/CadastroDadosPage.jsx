import { useState } from 'react'
import { useNavigate, useLocation, Link, Navigate } from 'react-router-dom'
import LayoutAutenticacao from '../componentes/LayoutAutenticacao'
import CampoTexto from '../componentes/CampoTexto'
import Botao from '../componentes/Botao'
import {
  validarObrigatorio,
  validarEmail,
  validarSenha,
  validarConfirmacaoSenha,
} from '../utilitarios/validators'

export default function CadastroDadosPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const cpf = location.state?.cpf

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [confirmacao, setConfirmacao] = useState('')
  const [erros, setErros] = useState({})

  // Se a pessoa chegar direto nessa URL sem passar pelo passo 1, volta para o início.
  if (!cpf) {
    return <Navigate to="/cadastro" replace />
  }

  function validar() {
    const novosErros = {
      nome: validarObrigatorio(nome, 'O nome completo'),
      email: validarEmail(email),
      senha: validarSenha(senha),
      confirmacao: validarConfirmacaoSenha(senha, confirmacao),
    }
    setErros(novosErros)
    return Object.values(novosErros).every((mensagem) => !mensagem)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validar()) return

    navigate('/cadastro-finalizado', { state: { nome, email } })
  }

  return (
    <LayoutAutenticacao
      frase="Seus dados de hoje são a base do seu portal de estudos de amanhã."
      autor="Equipe Academia"
    >
      <span className="tela-auth__passo">Passo 2 de 2</span>
      <h1 className="tela-auth__titulo">Quase lá</h1>
      <p className="tela-auth__subtitulo">Complete seus dados para finalizar o cadastro.</p>

      <form onSubmit={handleSubmit} noValidate>
        <CampoTexto
          label="Nome completo"
          name="nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Como você quer ser chamado no portal"
          error={erros.nome}
          autoComplete="name"
        />

        <CampoTexto
          label="E-mail"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="voce@email.com"
          error={erros.email}
          autoComplete="email"
        />

        <CampoTexto
          label="Senha"
          name="senha"
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          placeholder="Crie uma senha"
          error={erros.senha}
          autoComplete="new-password"
        />

        <CampoTexto
          label="Confirmar senha"
          name="confirmacao"
          type="password"
          value={confirmacao}
          onChange={(e) => setConfirmacao(e.target.value)}
          placeholder="Repita a senha"
          error={erros.confirmacao}
          autoComplete="new-password"
        />

        <Botao type="submit" fullWidth>
          Concluir cadastro
        </Botao>

        <p className="tela-auth__rodape">
          Já tem uma conta? <Link to="/login">Faça login aqui</Link>
        </p>
      </form>
    </LayoutAutenticacao>
  )
}

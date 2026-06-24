import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import LayoutAutenticacao from '../componentes/LayoutAutenticacao'
import CampoTexto from '../componentes/CampoTexto'
import Botao from '../componentes/Botao'
import { validarSenha, validarConfirmacaoSenha } from '../utilitarios/validators'

export default function NovaSenhaPage() {
  const [senha, setSenha] = useState('')
  const [confirmacao, setConfirmacao] = useState('')
  const [erros, setErros] = useState({})
  const [concluido, setConcluido] = useState(false)
  const navigate = useNavigate()

  function validar() {
    const novosErros = {
      senha: validarSenha(senha),
      confirmacao: validarConfirmacaoSenha(senha, confirmacao),
    }
    setErros(novosErros)
    return !novosErros.senha && !novosErros.confirmacao
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validar()) return
    setConcluido(true)
  }

  return (
    <LayoutAutenticacao
      frase="Cada nova senha é uma porta. O importante é não esquecer o caminho até ela."
      autor="Equipe Academia"
    >
      {concluido ? (
        <div className="tela-auth__sucesso">
          <span className="tela-auth__sucesso-icone">
            <ShieldCheck size={26} strokeWidth={2} />
          </span>
          <h1 className="tela-auth__titulo">Senha redefinida!</h1>
          <p className="tela-auth__subtitulo">
            Sua nova senha já está ativa. Use-a no seu próximo acesso.
          </p>
          <Botao fullWidth onClick={() => navigate('/login')}>
            Voltar ao login
          </Botao>
        </div>
      ) : (
        <>
          <h1 className="tela-auth__titulo">Defina uma nova senha</h1>
          <p className="tela-auth__subtitulo">
            Escolha uma senha forte com pelo menos 6 caracteres.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <CampoTexto
              label="Nova senha"
              name="senha"
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Crie uma nova senha"
              error={erros.senha}
              autoComplete="new-password"
            />

            <CampoTexto
              label="Confirmar nova senha"
              name="confirmacao"
              type="password"
              value={confirmacao}
              onChange={(e) => setConfirmacao(e.target.value)}
              placeholder="Repita a nova senha"
              error={erros.confirmacao}
              autoComplete="new-password"
            />

            <Botao type="submit" fullWidth>
              Salvar nova senha
            </Botao>

            <p className="tela-auth__rodape">
              <Link to="/login">Voltar ao login</Link>
            </p>
          </form>
        </>
      )}
    </LayoutAutenticacao>
  )
}

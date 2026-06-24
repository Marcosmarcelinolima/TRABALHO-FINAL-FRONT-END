import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import LayoutAutenticacao from '../componentes/LayoutAutenticacao'
import CampoTexto from '../componentes/CampoTexto'
import Botao from '../componentes/Botao'
import { useUsuario } from '../contexto/UsuarioContext'
import { validarObrigatorio, validarSenha } from '../utilitarios/validators'

export default function LoginPage() {
  const [usuarioInput, setUsuarioInput] = useState('')
  const [senha, setSenha] = useState('')
  const [erros, setErros] = useState({})
  const { setUsuario } = useUsuario()
  const navigate = useNavigate()

  function validar() {
    const novosErros = {
      usuarioInput: validarObrigatorio(usuarioInput, 'O nome de usuário'),
      senha: validarSenha(senha, 4),
    }
    setErros(novosErros)
    return !novosErros.usuarioInput && !novosErros.senha
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validar()) return

    setUsuario({
      nome: usuarioInput,
      email: usuarioInput.includes('@') ? usuarioInput : `${usuarioInput}@academia.edu`,
      login: usuarioInput,
    })
    navigate('/dashboard')
  }

  return (
    <LayoutAutenticacao
      frase="Educação não é o aprendizado de fatos, mas o treinamento da mente para pensar."
      autor="Albert Einstein"
    >
      <h1 className="tela-auth__titulo">Bem-vindo de volta</h1>
      <p className="tela-auth__subtitulo">
        Insira suas credenciais para acessar seu painel acadêmico.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <CampoTexto
          label="Nome de usuário"
          name="usuario"
          value={usuarioInput}
          onChange={(e) => setUsuarioInput(e.target.value)}
          placeholder="Como te chamamos por aqui?"
          error={erros.usuarioInput}
          autoComplete="username"
        />

        <div className="campo__linha-topo">
          <label htmlFor="senha" className="campo__label">
            Senha
          </label>
          <Link to="/recuperar-senha" className="link-discreto">
            Esqueceu?
          </Link>
        </div>
        <CampoTexto
          id="senha"
          name="senha"
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          placeholder="Sua senha"
          error={erros.senha}
          autoComplete="current-password"
        />

        <Botao type="submit" fullWidth>
          Entrar
        </Botao>

        <p className="tela-auth__rodape">
          Ainda não tem uma conta? <Link to="/cadastro">Cadastre-se aqui</Link>
        </p>
      </form>
    </LayoutAutenticacao>
  )
}

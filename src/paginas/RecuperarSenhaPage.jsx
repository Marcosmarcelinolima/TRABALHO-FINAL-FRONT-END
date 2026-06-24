import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MailCheck } from 'lucide-react'
import LayoutAutenticacao from '../componentes/LayoutAutenticacao'
import CampoTexto from '../componentes/CampoTexto'
import Botao from '../componentes/Botao'
import { validarEmail } from '../utilitarios/validators'

export default function RecuperarSenhaPage() {
  const [email, setEmail] = useState('')
  const [erro, setErro] = useState('')
  const [enviado, setEnviado] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    const mensagemErro = validarEmail(email)
    setErro(mensagemErro)
    if (mensagemErro) return

    // Não há back-end de e-mail aqui — simula o envio do link de recuperação.
    setEnviado(true)
  }

  return (
    <LayoutAutenticacao
      frase="O conhecimento que não se aplica é apenas um peso na memória."
      autor="Provérbio popular"
    >
      {enviado ? (
        <div className="tela-auth__sucesso">
          <span className="tela-auth__sucesso-icone">
            <MailCheck size={26} strokeWidth={2} />
          </span>
          <h1 className="tela-auth__titulo">Verifique seu e-mail</h1>
          <p className="tela-auth__subtitulo">
            Enviamos um link de recuperação para <strong>{email}</strong>. Use o
            código recebido para definir uma nova senha.
          </p>
          <Link to="/nova-senha">
            <Botao fullWidth>Já recebi o código</Botao>
          </Link>
          <p className="tela-auth__rodape">
            <Link to="/login">Voltar ao login</Link>
          </p>
        </div>
      ) : (
        <>
          <h1 className="tela-auth__titulo">Recuperar senha</h1>
          <p className="tela-auth__subtitulo">
            Informe o e-mail cadastrado para receber o link de recuperação.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <CampoTexto
              label="E-mail"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@email.com"
              error={erro}
              autoComplete="email"
            />

            <Botao type="submit" fullWidth>
              Enviar link de recuperação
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

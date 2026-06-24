import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import LayoutAutenticacao from '../componentes/LayoutAutenticacao'
import CampoTexto from '../componentes/CampoTexto'
import Botao from '../componentes/Botao'
import { validarCPF, formatarCPF } from '../utilitarios/validators'

export default function CadastroPage() {
  const [cpf, setCpf] = useState('')
  const [erro, setErro] = useState('')
  const navigate = useNavigate()

  function handleChange(e) {
    setCpf(formatarCPF(e.target.value))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const mensagemErro = validarCPF(cpf)
    setErro(mensagemErro)
    if (mensagemErro) return

    // Leva o CPF para o passo 2 via state da rota.
    navigate('/cadastro/dados', { state: { cpf } })
  }

  return (
    <LayoutAutenticacao
      frase="Toda jornada acadêmica começa com um único cadastro."
      autor="Equipe Academia"
    >
      <span className="tela-auth__passo">Passo 1 de 2</span>
      <h1 className="tela-auth__titulo">Cadastre-se</h1>
      <p className="tela-auth__subtitulo">
        Por favor, insira seu CPF para prosseguir.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <CampoTexto
          label="CPF"
          name="cpf"
          value={cpf}
          onChange={handleChange}
          placeholder="000.000.000-00"
          error={erro}
          autoComplete="off"
        />

        <Botao type="submit" fullWidth>
          Prosseguir
        </Botao>

        <p className="tela-auth__rodape">
          Já tem uma conta? <Link to="/login">Faça login aqui</Link>
        </p>
      </form>
    </LayoutAutenticacao>
  )
}

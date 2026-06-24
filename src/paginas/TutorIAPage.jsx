import { useState } from 'react'
import { Sparkles, RotateCw } from 'lucide-react'
import EstruturaPagina from '../componentes/EstruturaPagina'
import Cabecalho from '../componentes/Cabecalho'
import Cartao from '../componentes/Cartao'
import Botao from '../componentes/Botao'
import Carregando from '../componentes/Carregando'
import AvisoErro from '../componentes/AvisoErro'
import { buscarDicaDeEstudo } from '../servicos/tutorIAService'

export default function TutorIAPage() {
  const [dica, setDica] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')

  async function pedirDica() {
    setCarregando(true)
    setErro('')
    try {
      const texto = await buscarDicaDeEstudo()
      setDica(texto)
    } catch (err) {
      setErro(err.message)
    } finally {
      setCarregando(false)
    }
  }

  return (
    <EstruturaPagina>
      <Cabecalho
        titulo="TutorIA"
        subtitulo="Peça uma dica de estudo gerada a partir de uma API externa"
      />

      <Cartao eyebrow="Assistente" titulo="Converse com a TutorIA" className="tutoria-card">
        <div className="tutoria-card__balao">
          <span className="tutoria-card__avatar">
            <Sparkles size={18} strokeWidth={2} />
          </span>

          <div className="tutoria-card__resposta">
            {carregando && <Carregando texto="A TutorIA está pensando..." />}

            {!carregando && erro && <AvisoErro mensagem={erro} onRetry={pedirDica} />}

            {!carregando && !erro && dica && <p>“{dica}”</p>}

            {!carregando && !erro && !dica && (
              <p className="tutoria-card__vazio">
                Clique no botão abaixo para receber sua primeira dica de estudo.
              </p>
            )}
          </div>
        </div>

        <Botao onClick={pedirDica} disabled={carregando} icon={<RotateCw size={16} strokeWidth={2} />}>
          {dica ? 'Pedir outra dica' : 'Pedir dica de estudo'}
        </Botao>
      </Cartao>
    </EstruturaPagina>
  )
}

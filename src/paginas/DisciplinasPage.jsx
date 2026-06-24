import EstruturaPagina from '../componentes/EstruturaPagina'
import Cabecalho from '../componentes/Cabecalho'
import CartaoDisciplina from '../componentes/CartaoDisciplina'
import { disciplinas } from '../dados/disciplinas'

export default function DisciplinasPage() {
  return (
    <EstruturaPagina>
      <Cabecalho
        titulo="Disciplinas"
        subtitulo={`${disciplinas.length} disciplinas no seu período atual`}
      />

      <div className="grade-disciplinas">
        {disciplinas.map((disciplina) => (
          <CartaoDisciplina key={disciplina.id} disciplina={disciplina} />
        ))}
      </div>
    </EstruturaPagina>
  )
}

import { Clock, GraduationCap } from 'lucide-react'

// Cartao de disciplina — recebe uma disciplina via props e é renderizado
// dentro de um .map() na tela de Disciplinas (cada um com sua prop `key`).

export default function CartaoDisciplina({ disciplina }) {
  const { nome, professor, cargaHoraria, periodo, progresso, status, resumo } = disciplina
  const concluida = status === 'Concluída'

  return (
    <article className="disciplina-card">
      <div className="disciplina-card__topo">
        <span className={`disciplina-card__status ${concluida ? 'disciplina-card__status--ok' : ''}`}>
          {status}
        </span>
        <span className="disciplina-card__periodo">{periodo}</span>
      </div>

      <h3 className="disciplina-card__nome">{nome}</h3>
      <p className="disciplina-card__resumo">{resumo}</p>

      <div className="disciplina-card__meta">
        <span>
          <GraduationCap size={15} strokeWidth={2} />
          {professor}
        </span>
        <span>
          <Clock size={15} strokeWidth={2} />
          {cargaHoraria}h
        </span>
      </div>

      <div className="disciplina-card__progresso">
        <div
          className="disciplina-card__progresso-barra"
          style={{ width: `${progresso}%` }}
        />
      </div>
      <span className="disciplina-card__progresso-valor">{progresso}% concluído</span>
    </article>
  )
}

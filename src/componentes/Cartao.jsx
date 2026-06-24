// Componente "container": recebe título/badge opcionais via props e o conteúdo via children.
// Reutilizado em várias telas (Dashboard, Disciplinas, Perfil, TutorIA).

export default function Cartao({ titulo, badge, eyebrow, children, className = '' }) {
  return (
    <section className={`card ${className}`}>
      {(eyebrow || badge) && (
        <div className="card__topo">
          {eyebrow && <span className="card__eyebrow">{eyebrow}</span>}
          {badge && <span className="card__badge">{badge}</span>}
        </div>
      )}
      {titulo && <h3 className="card__titulo">{titulo}</h3>}
      <div className="card__conteudo">{children}</div>
    </section>
  )
}

// Cartao pequeno usado no grid de estatísticas do Dashboard.

export default function CartaoEstatistica({ icone, valor, rotulo, descricao }) {
  return (
    <div className="stat-card">
      <span className="stat-card__icone">{icone}</span>
      <strong className="stat-card__valor">{valor}</strong>
      <span className="stat-card__rotulo">{rotulo}</span>
      {descricao && <span className="stat-card__descricao">{descricao}</span>}
    </div>
  )
}

// Indicador de carregamento — usado nos três estados (loading/erro/dados) das telas que consomem API.

export default function Carregando({ texto = 'Carregando...' }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader__lampada">
        <span className="loader__ponto" />
        <span className="loader__ponto" />
        <span className="loader__ponto" />
      </span>
      <p className="loader__texto">{texto}</p>
    </div>
  )
}

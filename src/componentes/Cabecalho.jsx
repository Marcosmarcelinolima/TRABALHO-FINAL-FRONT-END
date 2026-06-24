// Cabeçalho usado no topo das telas internas (Dashboard, Disciplinas, Perfil, TutorIA).
// `children` funciona como um slot opcional para ações (ex.: um botão à direita).

export default function Cabecalho({ titulo, subtitulo, children }) {
  return (
    <header className="cabecalho-pagina">
      <div>
        <h1 className="cabecalho-pagina__titulo">{titulo}</h1>
        {subtitulo && <p className="cabecalho-pagina__subtitulo">{subtitulo}</p>}
      </div>
      {children && <div className="cabecalho-pagina__acoes">{children}</div>}
    </header>
  )
}

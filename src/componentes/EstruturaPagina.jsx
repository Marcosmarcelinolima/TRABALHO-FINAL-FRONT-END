import BarraLateral from './BarraLateral'

// Estrutura compartilhada por todas as telas internas — recebe a tela atual via children.
export default function EstruturaPagina({ children }) {
  return (
    <div className="app-shell">
      <BarraLateral />
      <main className="app-shell__conteudo">{children}</main>
    </div>
  )
}

import { AlertTriangle } from 'lucide-react'
import Botao from './Botao'

// Banner de erro reutilizado nas telas que consomem API (Dashboard, TutorIA).
// Recebe uma ação opcional de "tentar novamente" via prop.

export default function AvisoErro({ mensagem, onRetry }) {
  return (
    <div className="erro-banner" role="alert">
      <AlertTriangle size={20} strokeWidth={2} />
      <p>{mensagem}</p>
      {onRetry && (
        <Botao variant="ghost" onClick={onRetry}>
          Tentar novamente
        </Botao>
      )}
    </div>
  )
}

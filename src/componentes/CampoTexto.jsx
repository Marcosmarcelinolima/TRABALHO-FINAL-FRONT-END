// Campo de formulário controlado e reutilizável.
// Recebe value/onChange (formulário controlado) e exibe mensagem de erro
// condicionalmente, usando o operador && — atende RF7 (validação) em um único lugar.

export default function CampoTexto({
  label,
  id,
  name,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  error = '',
  helperText = '',
  autoComplete,
  rightSlot = null,
}) {
  const inputId = id || name

  return (
    <div className={`campo ${error ? 'campo--erro' : ''}`}>
      {label && (
        <label htmlFor={inputId} className="campo__label">
          {label}
        </label>
      )}

      <div className="campo__controle">
        <input
          id={inputId}
          name={name}
          type={type}
          className="campo__input"
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
        />
        {rightSlot && <div className="campo__slot">{rightSlot}</div>}
      </div>

      {error && <p className="campo__mensagem-erro">{error}</p>}
      {!error && helperText && <p className="campo__ajuda">{helperText}</p>}
    </div>
  )
}

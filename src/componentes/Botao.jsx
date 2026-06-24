// Botão reutilizável com variantes visuais.
// Demonstra o uso de props para parametrizar um componente e da prop `children`.

export default function Botao({
  children,
  variant = 'primary',
  type = 'button',
  fullWidth = false,
  disabled = false,
  onClick,
  icon = null,
}) {
  const classes = [
    'botao',
    `botao--${variant}`,
    fullWidth ? 'botao--full' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button className={classes} type={type} disabled={disabled} onClick={onClick}>
      {icon && <span className="botao__icone">{icon}</span>}
      <span>{children}</span>
    </button>
  )
}

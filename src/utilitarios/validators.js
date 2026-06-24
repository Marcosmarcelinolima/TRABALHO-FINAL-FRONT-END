// Funções simples de validação usadas nos formulários controlados.
// Cada função retorna uma string com a mensagem de erro, ou '' quando o valor é válido.

export function validarObrigatorio(valor, rotulo = 'Este campo') {
  if (!valor || !valor.trim()) {
    return `${rotulo} é obrigatório.`
  }
  return ''
}

export function validarEmail(valor) {
  if (!valor || !valor.trim()) {
    return 'O e-mail é obrigatório.'
  }
  const padrao = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!padrao.test(valor.trim())) {
    return 'Informe um e-mail válido.'
  }
  return ''
}

export function validarCPF(valor) {
  if (!valor || !valor.trim()) {
    return 'O CPF é obrigatório.'
  }
  const digitos = valor.replace(/\D/g, '')
  if (digitos.length !== 11) {
    return 'O CPF deve ter 11 dígitos.'
  }
  return ''
}

export function validarSenha(valor, minimo = 6) {
  if (!valor) {
    return 'A senha é obrigatória.'
  }
  if (valor.length < minimo) {
    return `A senha deve ter pelo menos ${minimo} caracteres.`
  }
  return ''
}

export function validarConfirmacaoSenha(senha, confirmacao) {
  if (!confirmacao) {
    return 'Confirme a sua senha.'
  }
  if (senha !== confirmacao) {
    return 'As senhas não coincidem.'
  }
  return ''
}

// Aplica uma máscara simples de CPF (000.000.000-00) enquanto o usuário digita.
export function formatarCPF(valor) {
  const digitos = valor.replace(/\D/g, '').slice(0, 11)
  return digitos
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
}

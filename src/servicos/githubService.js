// Serviço usado pelo card "Perfil GitHub" do Dashboard.
// Busca os dados públicos de um usuário do GitHub.

export async function buscarUsuarioGitHub(username) {
  const response = await fetch(`https://api.github.com/users/${username}`)

  // Importante: checar res.ok ANTES de tentar interpretar o corpo da resposta.
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`Usuário "${username}" não foi encontrado no GitHub.`)
    }
    throw new Error('Não foi possível consultar o GitHub agora.')
  }

  const dados = await response.json()
  return dados
}

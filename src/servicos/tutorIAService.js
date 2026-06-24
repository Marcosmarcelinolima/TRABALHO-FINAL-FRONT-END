// Serviço usado pela tela TutorIA.
// Consome um endpoint público de texto para simular a resposta de um tutor de estudos.
// API: Advice Slip (https://api.adviceslip.com) — não exige chave de API.

const ENDPOINT = 'https://api.adviceslip.com/advice'

export async function buscarDicaDeEstudo() {
  const response = await fetch(ENDPOINT)

  if (!response.ok) {
    throw new Error('A TutorIA não conseguiu responder agora. Tente novamente.')
  }

  const dados = await response.json()
  const texto = dados?.slip?.advice

  if (!texto) {
    throw new Error('A TutorIA retornou uma resposta vazia.')
  }

  return texto
}

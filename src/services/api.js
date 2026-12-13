// Funções que conversam com APIs de fora do site.
// Ficam separadas das páginas para a página só se preocupar em mostrar os dados.

// API pública do GitHub: devolve a lista dos meus repositórios em JSON.
// "sort=updated" pede os atualizados mais recentemente primeiro.
const URL_REPOSITORIOS = 'https://api.github.com/users/gabrieljanuth1-code/repos?sort=updated'

// async/await: "await" espera a resposta chegar antes de ir para a próxima linha
export async function buscarRepositorios() {
  const resposta = await fetch(URL_REPOSITORIOS)

  // resposta.ok é false quando a API devolve erro (ex.: limite de pedidos)
  if (!resposta.ok) {
    throw new Error('A API do GitHub respondeu com erro')
  }

  return resposta.json() // transforma o texto da resposta em uma lista do JavaScript
}

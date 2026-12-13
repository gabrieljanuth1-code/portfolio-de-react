import { useState, useEffect } from 'react'
import { buscarRepositorios } from '../services/api'
import Cartao from '../components/Cartao'

// Página "/repositorios": busca os repositórios na API do GitHub e mostra um cartão para cada um
function Repositorios() {
  const [repositorios, setRepositorios] = useState([]) // a lista que veio da API
  const [carregando, setCarregando] = useState(true) // true enquanto espera a resposta
  const [erro, setErro] = useState(false) // true se a API não responder

  // Roda uma vez, quando a página abre
  useEffect(() => {
    buscarRepositorios()
      .then((lista) => setRepositorios(lista)) // deu certo: guarda a lista
      .catch(() => setErro(true)) // deu errado: mostra a mensagem de erro
      .finally(() => setCarregando(false)) // nos dois casos: parou de carregar
  }, [])

  return (
    <section className="mx-auto max-w-[1040px] py-16">
      <h1 className="mb-3 text-5xl leading-none italic md:text-7xl">Meus repositórios</h1>
      <p className="mb-12">Lista puxada direto do meu GitHub, pela API pública do GitHub.</p>

      {/* Só um destes três aparece, dependendo do estado */}
      {carregando && <p className="font-mao text-2xl">Buscando os repositórios...</p>}

      {erro && (
        <Cartao className="w-fit">
          <p>Não consegui buscar os repositórios agora. Recarregue a página em alguns minutos.</p>
        </Cartao>
      )}

      {!carregando && !erro && (
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {repositorios.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              className="block odd:-rotate-1 even:rotate-1 hover:rotate-0"
            >
              <Cartao className="h-full">
                <h2 className="mb-2 text-2xl leading-tight break-words italic">{repo.name}</h2>

                {/* || = "se não tiver descrição, usa este texto" */}
                <p className="mb-4 text-sm">{repo.description || 'Sem descrição.'}</p>

                <p className="font-mao text-xl">
                  {repo.language || 'Sem linguagem'} · atualizado em{' '}
                  {new Date(repo.updated_at).toLocaleDateString('pt-BR')}
                </p>
              </Cartao>
            </a>
          ))}
        </div>
      )}
    </section>
  )
}

export default Repositorios

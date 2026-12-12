import './NomeRecortado.css'

// Cada letra do nome é uma imagem recortada de revista (pasta public/imagens/letras).
// O nome está separado em duas palavras para a quebra de linha não cortar uma palavra no meio.
// Os dois "a" têm recortes diferentes, por isso os arquivos se chamam a1 e a2.
const palavras = [
  ['G', 'a1', 'b', 'r', 'i', 'e', 'l'],
  ['J', 'a2', 'n', 'u', 't', 'h'],
]

function NomeRecortado() {
  return (
    // aria-label: o leitor de tela lê o nome, já que as letras são imagens
    <span className="nome" aria-label="Gabriel Januth">
      {palavras.map((palavra, indicePalavra) => (
        <span className="nome-palavra" key={indicePalavra}>
          {palavra.map((arquivo) => (
            <img
              key={arquivo}
              src={`/imagens/letras/${arquivo}.png`}
              alt=""
              className="nome-letra"
            />
          ))}
        </span>
      ))}
    </span>
  )
}

export default NomeRecortado

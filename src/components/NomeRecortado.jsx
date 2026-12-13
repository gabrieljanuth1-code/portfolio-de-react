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
    <span aria-label="Gabriel Januth" className="flex flex-wrap gap-x-5 gap-y-1.5 md:gap-x-8">
      {palavras.map((palavra, indicePalavra) => (
        <span key={indicePalavra} className="flex items-center">
          {palavra.map((arquivo) => (
            <img
              key={arquivo}
              src={`/imagens/letras/${arquivo}.png`}
              alt=""
              // odd/even: letras ímpares tortas para um lado, pares para o outro
              className="-mr-1 h-[52px] odd:-rotate-4 even:rotate-3 md:h-[85px]"
            />
          ))}
        </span>
      ))}
    </span>
  )
}

export default NomeRecortado

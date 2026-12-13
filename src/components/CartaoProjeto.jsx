import Cartao from './Cartao'
import BotaoLink from './BotaoLink'

// Cartão de um projeto: o texto num Cartao e as telas coladas do lado.
// "selo" e "link" são opcionais: só aparecem se o projeto tiver.
// "invertido" troca os lados (telas à esquerda e texto à direita).
function CartaoProjeto({ titulo, descricao, imagens, selo, link, textoLink, invertido }) {
  // Colunas da grade no computador: 320px para o texto e o resto (1fr) para as telas
  const colunas = invertido ? 'md:grid-cols-[1fr_320px]' : 'md:grid-cols-[320px_1fr]'
  const ladoDoTexto = invertido ? 'rotate-[1.5deg] md:order-2' : '-rotate-[1.5deg]'

  return (
    <article className={`grid items-start gap-10 ${colunas}`}>
      <Cartao className={ladoDoTexto}>
        {/* && = "se existir selo, mostra o selo" */}
        {selo && (
          <span className="absolute -top-7 -right-2 grid size-[76px] rotate-12 place-items-center rounded-full border-3 border-dotted border-white bg-vermelho text-center font-mao text-lg leading-none text-white md:-right-6 md:size-[92px] md:text-[1.35rem]">
            {selo}
          </span>
        )}

        <h2 className="mb-3 text-[2.6rem] leading-tight italic">{titulo}</h2>
        <p className="mb-5">{descricao}</p>

        {link && <BotaoLink href={link}>{textoLink}</BotaoLink>}
      </Cartao>

      {/* Uma imagem para cada tela, tortas como fotos impressas */}
      <div className="grid grid-cols-2 gap-5">
        {imagens.map((imagem) => (
          <img
            key={imagem.src}
            src={imagem.src}
            alt={imagem.alt}
            className="w-full border-8 border-creme shadow-papel odd:-rotate-2 even:rotate-2"
          />
        ))}
      </div>
    </article>
  )
}

export default CartaoProjeto

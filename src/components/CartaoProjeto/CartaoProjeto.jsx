import './CartaoProjeto.css'

// Cartão de um projeto: um bilhete com o texto e as telas coladas do lado.
// "selo" e "link" são opcionais: só aparecem se o projeto tiver.
// "textoLink" é o texto do botão (ex.: "Jogar no itch.io").
function CartaoProjeto({ titulo, descricao, imagens, selo, link, textoLink }) {
  return (
    <article className="cartao">
      <div className="cartao-texto bilhete">
        <span className="fita"></span>

        {/* && = "se existir selo, mostra o selo" */}
        {selo && <span className="cartao-selo">{selo}</span>}

        <h3>{titulo}</h3>
        <p>{descricao}</p>

        {/* target="_blank" abre o link numa aba nova, sem sair do portfólio */}
        {link && (
          <a href={link} target="_blank" className="cartao-link">
            {textoLink}
          </a>
        )}
      </div>

      {/* Uma imagem para cada tela da lista */}
      <div className="cartao-telas">
        {imagens.map((imagem) => (
          <img key={imagem.src} src={imagem.src} alt={imagem.alt} className="cartao-tela" />
        ))}
      </div>
    </article>
  )
}

export default CartaoProjeto

import './Contato.css'

// Bilhete com o celular e o e-mail, no fim da página.
// "tel:" abre o discador no celular e "mailto:" abre o programa de e-mail.
function Contato() {
  return (
    <section className="secao contato">
      <div className="contato-bilhete bilhete">
        <span className="fita fita-rosa"></span>
        <h2>Contato</h2>

        <p>
          Celular: <a href="tel:+5598992282808">(98) 99228-2808</a>
        </p>
        <p>
          E-mail: <a href="mailto:gabriejanuth@outlook.com">gabriejanuth@outlook.com</a>
        </p>
      </div>
    </section>
  )
}

export default Contato

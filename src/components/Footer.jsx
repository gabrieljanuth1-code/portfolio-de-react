import Cartao from './Cartao'
import Gato from './Gato'

// Rodapé que aparece em todas as páginas: o gato à esquerda e o contato à direita.
// "tel:" abre o discador no celular e "mailto:" abre o programa de e-mail.
function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1040px] flex-col-reverse items-center gap-6 px-6 pt-16 pb-6 md:flex-row md:items-end md:justify-between">
      <Gato />

      <Cartao corDaFita="rosa" className="mb-0 rotate-2 md:mb-24">
        <h2 className="mb-3 text-[2.2rem] leading-tight italic">Contato</h2>
        <p className="my-1">
          Celular:{' '}
          <a href="tel:+5598992282808" className="text-vermelho underline underline-offset-4">
            (98) 99228-2808
          </a>
        </p>
        <p className="my-1">
          E-mail:{' '}
          <a href="mailto:gabriejanuth@outlook.com" className="text-vermelho underline underline-offset-4">
            gabriejanuth@outlook.com
          </a>
        </p>
      </Cartao>
    </footer>
  )
}

export default Footer

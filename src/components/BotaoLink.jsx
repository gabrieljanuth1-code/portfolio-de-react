// Igual ao Botao, mas é um link: leva para o endereço "href" numa aba nova.
function BotaoLink({ children, href }) {
  return (
    <a
      href={href}
      target="_blank"
      className="inline-block -rotate-2 bg-vermelho px-4 py-1.5 font-mao text-[1.4rem] leading-snug text-white shadow-papel hover:rotate-0"
    >
      {children}
    </a>
  )
}

export default BotaoLink

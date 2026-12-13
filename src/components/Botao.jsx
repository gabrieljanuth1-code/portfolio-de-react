// Botão base do site: uma etiqueta vermelha, torta, como um recorte colado.
// Quando clicado, roda a função recebida em "onClick".
function Botao({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-block -rotate-2 cursor-pointer bg-vermelho px-4 py-1.5 font-mao text-[1.4rem] leading-snug text-white shadow-papel hover:rotate-0"
    >
      {children}
    </button>
  )
}

export default Botao

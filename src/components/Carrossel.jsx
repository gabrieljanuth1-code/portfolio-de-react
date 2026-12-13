import { useState, useEffect } from 'react'

const linguagens = ['HTML', 'CSS', 'JavaScript', 'React', 'Python', 'Git']

// Cada etiqueta tem 130px de largura (o mesmo valor está no w-[130px] lá embaixo)
const LARGURA_ITEM = 130

function Carrossel() {
  // Quantos pixels a fileira de etiquetas já andou para a esquerda
  const [deslocamento, setDeslocamento] = useState(0)

  useEffect(() => {
    function aoRolarMouse(evento) {
      // deltaY maior que 0 = rodinha do mouse para baixo
      if (evento.deltaY > 0) {
        // O % (resto da divisão) volta para o 0 quando passa da lista inteira: isso cria o loop
        setDeslocamento((atual) => (atual + 25) % (linguagens.length * LARGURA_ITEM))
      }
    }

    // Começa a "escutar" a rodinha do mouse quando o componente aparece
    window.addEventListener('wheel', aoRolarMouse)

    // Para de escutar quando o componente sai da tela
    return () => window.removeEventListener('wheel', aoRolarMouse)
  }, [])

  // A lista aparece duas vezes seguidas para não ficar buraco no fim do loop
  const listaDupla = [...linguagens, ...linguagens]

  return (
    // Faixa fixa no canto inferior direito, como uma tira de fita colada
    <aside
      aria-label="Linguagens que eu conheço"
      className="fixed right-6 bottom-6 z-20 w-[min(420px,calc(100%-3rem))] -rotate-2 overflow-hidden bg-fita-verde py-2 shadow-papel"
    >
      <div className="flex w-max" style={{ transform: `translateX(-${deslocamento}px)` }}>
        {listaDupla.map((linguagem, indice) => (
          <span
            key={indice}
            className="w-[130px] shrink-0 border-r border-dashed border-tinta text-center text-lg italic"
          >
            {linguagem}
          </span>
        ))}
      </div>
    </aside>
  )
}

export default Carrossel

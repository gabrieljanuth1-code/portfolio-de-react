import { useState, useEffect } from 'react'
import './Carrossel.css'

const linguagens = ['HTML', 'CSS', 'JavaScript', 'React', 'Python', 'Git']

// Cada etiqueta tem 130px de largura (o mesmo valor está no CSS)
const LARGURA_ITEM = 130

function Carrossel() {
  // Quantos pixels a fileira de etiquetas já andou para a esquerda
  const [deslocamento, setDeslocamento] = useState(0)

  useEffect(() => {
    function aoRolarMouse(evento) {
      // deltaY maior que 0 = rodinha do mouse para baixo
      if (evento.deltaY > 0) {
        // O % (resto da divisão) faz voltar ao 0 quando passa da lista inteira: isso cria o loop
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
    <aside className="carrossel" aria-label="Linguagens que eu conheço">
      <div
        className="carrossel-trilho"
        style={{ transform: `translateX(-${deslocamento}px)` }}
      >
        {listaDupla.map((linguagem, indice) => (
          <span className="carrossel-item" key={indice}>
            {linguagem}
          </span>
        ))}
      </div>
    </aside>
  )
}

export default Carrossel

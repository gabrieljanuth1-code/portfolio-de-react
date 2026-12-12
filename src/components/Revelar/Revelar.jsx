import { useEffect, useRef, useState } from 'react'

// Envolve uma seção e coloca a classe "visivel" nela quando ela entra na tela.
// O CSS usa essa classe para fazer as imagens entrarem deslizando.
// É usado só no Mar (onda) e no Encontro (homem e mulher).
// "limite" diz quanto da seção precisa estar na tela para começar:
// 0.25 = 25%, 1 = a seção inteira. Se ninguém passar, vale 0.25.
function Revelar({ children, className, limite = 0.25 }) {
  // useRef guarda uma referência para a <section> de verdade no HTML
  const secao = useRef(null)
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    // O IntersectionObserver é do navegador: ele avisa quando um elemento aparece na tela
    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas[0].isIntersecting) {
          setVisivel(true)
          observador.disconnect() // já apareceu uma vez, não precisa mais observar
        }
      },
      { threshold: limite }, // dispara quando essa parte da seção está visível
    )

    observador.observe(secao.current)

    return () => observador.disconnect()
  }, [limite])

  return (
    <section ref={secao} className={visivel ? className + ' visivel' : className}>
      {children}
    </section>
  )
}

export default Revelar

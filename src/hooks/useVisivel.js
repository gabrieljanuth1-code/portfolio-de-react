import { useEffect, useRef, useState } from 'react'

// Hook que avisa quando um elemento aparece na tela.
// Devolve [ref, visivel]: a ref vai no elemento e "visivel" vira true quando ele aparece.
// "limite" diz quanto do elemento precisa aparecer: 0.25 = 25%, 1 = inteiro.
function useVisivel(limite = 0.25) {
  // useRef guarda uma referência para o elemento de verdade no HTML
  const ref = useRef(null)
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    // O IntersectionObserver é do navegador: ele avisa quando o elemento entra na tela
    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas[0].isIntersecting) {
          setVisivel(true)
          observador.disconnect() // já apareceu uma vez, não precisa mais observar
        }
      },
      { threshold: limite },
    )

    observador.observe(ref.current)

    return () => observador.disconnect()
  }, [limite])

  return [ref, visivel]
}

export default useVisivel

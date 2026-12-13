import useVisivel from '../hooks/useVisivel'

// Cena do mar: o bobo da corte sentado nas pedras e uma onda
// que entra deslizando pela esquerda e para perto dele.
function Mar() {
  // limite 1 = a onda só entra quando a cena aparece inteira na tela
  const [ref, visivel] = useVisivel(0.75)

  return (
    <section ref={ref} className="relative mx-auto h-[220px] max-w-[1040px] py-16 md:h-[380px]">
      <img
        src="/imagens/onda.png"
        alt=""
        className={`pointer-events-none absolute bottom-5 left-0 w-[140px] transition-transform duration-[2500ms] ease-out motion-reduce:transition-none md:bottom-10 md:w-[320px] ${
          visivel ? 'translate-x-0' : '-translate-x-[120vw]'
        }`}
      />

      {/* As pedras e o bobo ficam juntos, para o bobo ser posicionado em cima da pedra */}
      <div className="absolute bottom-5 left-[155px] w-[175px] md:bottom-10 md:left-[360px] md:w-[400px]">
        <img src="/imagens/pedras.png" alt="" />
        <img
          src="/imagens/bobo.png"
          alt=""
          className="absolute bottom-1 left-[7px] w-[66px] md:bottom-2 md:left-[15px] md:w-[150px]"
        />
      </div>
    </section>
  )
}

export default Mar

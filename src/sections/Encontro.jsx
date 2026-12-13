import useVisivel from '../hooks/useVisivel'
import Voador from '../components/Voador'

// O homem entra pela esquerda e a mulher pela direita.
// Os dois param no meio, quase encostando as mãos.
function Encontro() {
  const [ref, visivel] = useVisivel()

  return (
    // A seção não tem texto, só os voadores; a altura garante espaço para eles
    <section ref={ref} className="relative mx-auto h-[380px] max-w-[1040px] py-16 md:h-[640px]">
      <Voador figura="/imagens/homem.png" pombo="/imagens/pombo-desenho.png" lado="esquerda" visivel={visivel} />
      <Voador figura="/imagens/mulher.png" pombo="/imagens/pombo-aquarela.png" lado="direita" visivel={visivel} />
    </section>
  )
}

export default Encontro

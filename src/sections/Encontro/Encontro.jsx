import Revelar from '../../components/Revelar/Revelar'
import Voador from '../../components/Voador/Voador'
import './Encontro.css'

// O homem entra pela esquerda e a mulher pela direita.
// Os dois param no meio, quase encostando as mãos.
function Encontro() {
  return (
    <Revelar className="secao encontro">
      <Voador figura="/imagens/homem.png" pombo="/imagens/pombo-desenho.png" lado="esquerda" />
      <Voador figura="/imagens/mulher.png" pombo="/imagens/pombo-aquarela.png" lado="direita" />
    </Revelar>
  )
}

export default Encontro

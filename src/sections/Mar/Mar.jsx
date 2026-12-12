import Revelar from '../../components/Revelar/Revelar'
import './Mar.css'

// Cena do mar: o bobo da corte sentado nas pedras e uma onda
// que entra deslizando pela esquerda (igual ao voo do homem) e para perto dele.
function Mar() {
  return (
    <Revelar className="secao mar" limite={1}>
      <img src="/imagens/onda.png" alt="" className="mar-onda" />

      {/* As pedras e o bobo ficam juntos numa div, para o bobo ser posicionado em cima da pedra */}
      <div className="mar-pedras">
        <img src="/imagens/pedras.png" alt="" />
        <img src="/imagens/bobo.png" alt="" className="mar-bobo" />
      </div>
    </Revelar>
  )
}

export default Mar

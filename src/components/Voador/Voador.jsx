import './Voador.css'

// Uma figura voando com um pombo em cima dela.
// lado="esquerda": entra pela esquerda e para um pouco à direita do meio.
// lado="direita": entra pela direita e para um pouco à esquerda do meio.
function Voador({ figura, pombo, lado }) {
  return (
    <div className={'voador voador-' + lado}>
      <img src={pombo} alt="" className="voador-pombo" />
      <img src={figura} alt="" className="voador-figura" />
    </div>
  )
}

export default Voador

// Pedaço de fita adesiva colado em cima de um bilhete.
// cor="verde" (padrão) ou cor="rosa"
function Fita({ cor = 'verde' }) {
  const estiloDaCor = cor === 'rosa' ? 'bg-fita-rosa rotate-5' : 'bg-fita-verde -rotate-4'

  return (
    <span
      className={`absolute -top-[14px] left-1/2 h-[30px] w-[110px] -translate-x-1/2 ${estiloDaCor}`}
    ></span>
  )
}

export default Fita

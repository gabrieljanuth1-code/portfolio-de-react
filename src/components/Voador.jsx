// Uma figura voando com um pombo em cima dela.
// lado="esquerda": entra pela esquerda e para um pouco antes do meio.
// lado="direita": entra pela direita e para um pouco depois do meio.
// visivel: quando vira true, a figura desliza até o lugar dela.
function Voador({ figura, pombo, lado, visivel }) {
  let posicao, margemDoPombo, foraDaTela

  if (lado === 'esquerda') {
    posicao = 'right-[calc(50%+10px)] top-[65px] md:top-[120px]' // mais baixo, para as mãos ficarem na mesma altura
    margemDoPombo = 'mb-[5px] md:mb-[10px]' // pombo um pouco acima da cabeça
    foraDaTela = '-translate-x-[120vw]' // começa fora da tela, à esquerda
  } else {
    posicao = 'left-[calc(50%+10px)] top-0'
    margemDoPombo = '-mb-4 md:-mb-[30px]' // margem negativa encosta o pombo na cabeça
    foraDaTela = 'translate-x-[120vw]' // começa fora da tela, à direita
  }

  // translate-x-0 = posição final. A "transition" faz a troca acontecer deslizando em 2,5s
  const movimento = visivel ? 'translate-x-0' : foraDaTela

  return (
    <div
      className={`pointer-events-none absolute w-[150px] transition-transform duration-[2500ms] ease-out motion-reduce:transition-none md:w-[280px] ${posicao} ${movimento}`}
    >
      <img src={pombo} alt="" className={`relative z-10 mx-auto w-[70px] md:w-[130px] ${margemDoPombo}`} />
      {/* -scale-x-100 espelha a figura, para ela olhar na direção certa */}
      <img src={figura} alt="" className="-scale-x-100" />
    </div>
  )
}

export default Voador

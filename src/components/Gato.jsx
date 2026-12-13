// Letras recortadas da mesma folha do nome.
// Não tinha "!" na folha, então o último é um "i" de cabeça para baixo.
const miau = ['m', 'i2', 'a3', 'u2', 'exclamacao']

// Gatinho parado no fim da página, com um balão de fala
function Gato() {
  return (
    // "relative" serve para o balão (absolute) se posicionar em relação ao gato
    <div className="relative mt-[120px] mb-16 w-fit md:mb-0">
      <img src="/imagens/gato.png" alt="" className="w-20 md:w-[110px]" />

      {/* O balão é uma imagem de fundo; as letras ficam no meio dele */}
      <p
        aria-label="miau!"
        className="absolute bottom-[85px] left-[65px] flex h-[114px] w-[150px] items-center justify-center bg-[url(/imagens/balao.png)] bg-contain bg-center bg-no-repeat pb-[30px] pl-2 md:bottom-[120px] md:left-[90px] md:h-[144px] md:w-[190px] md:pb-[38px]"
      >
        {miau.map((letra) => (
          <img
            key={letra}
            src={`/imagens/letras/${letra}.png`}
            alt=""
            className="-mr-0.5 h-6 odd:-rotate-6 even:rotate-5 md:h-[30px]"
          />
        ))}
      </p>
    </div>
  )
}

export default Gato

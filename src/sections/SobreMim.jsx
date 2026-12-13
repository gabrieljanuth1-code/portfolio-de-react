import NomeRecortado from '../components/NomeRecortado'
import Fita from '../components/Fita'
import Cartao from '../components/Cartao'

// Habilidades que eu domino. Para adicionar outra, é só escrever aqui na lista.
const habilidades = [
  'Python',
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Inteligência Artificial',
  'Power BI',
  'Excel',
]

function SobreMim() {
  return (
    <section className="relative mx-auto max-w-[1040px] py-16">
      {/* Ilustrações de enfeite (alt="" porque são só decoração).
          "hidden md:block" = escondidas no celular, aparecem no computador */}
      <img
        src="/imagens/sol.png"
        alt=""
        className="pointer-events-none absolute top-[150px] -right-[50px] z-10 hidden w-[150px] rotate-12 md:block"
      />
      <img
        src="/imagens/jornal.png"
        alt=""
        className="pointer-events-none absolute top-10 -left-[70px] hidden w-[190px] -rotate-6 opacity-90 md:block"
      />

      <h1 className="relative mb-12">
        <NomeRecortado />
      </h1>

      {/* Celular: uma coluna. Computador: foto (280px) à esquerda e textos à direita */}
      <div className="grid justify-items-center gap-12 md:grid-cols-[280px_1fr] md:items-start md:justify-items-stretch">
        {/* Foto estilo polaroid presa com fita */}
        <figure className="relative w-[240px] -rotate-3 bg-creme px-3.5 pt-3.5 shadow-papel md:w-auto">
          <Fita />
          <img
            src="/imagens/foto.jpg"
            alt="Foto de Gabriel Januth"
            className="aspect-square w-full object-cover"
          />
          <figcaption className="pt-2 pb-3 text-center font-mao text-[1.6rem]">
            Gabriel Januth, que sou eu né(eu acho).
          </figcaption>
        </figure>

        <div className="relative flex max-w-[60ch] flex-col gap-8">
          <Cartao corDaFita="rosa">
            <h2 className="mb-3 text-[2.2rem] leading-tight italic">Sobre mim</h2>
            <p>
              Sou aluno do 2º período de Engenharia de Computação na Universidade Ceuma, em São Luís do Maranhão,
              gosto da ideia de constantemente aprender coisas novas e mutáveis, e a área de tecnologia me
              proporciona isso diariamente conhecendo tecnologias e linguagens novas. Atualmente alem de estudar cuido da mídia da LAG(Liga Acadêmica de games)
              da Oxygeni.
            </p>
          </Cartao>

          {/* Habilidades: uma etiqueta de papel para cada item da lista */}
          <div>
            <h2 className="mb-3 font-mao text-[1.8rem] leading-tight">O que eu sei fazer</h2>
            <ul className="flex flex-wrap gap-3">
              {habilidades.map((habilidade) => (
                <li
                  key={habilidade}
                  className="bg-creme px-3 py-1 text-lg shadow-papel odd:-rotate-2 even:rotate-2"
                >
                  {habilidade}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <img
        src="/imagens/nuvem.png"
        alt=""
        className="pointer-events-none absolute right-0 -bottom-[110px] hidden w-[260px] md:block"
      />
    </section>
  )
}

export default SobreMim

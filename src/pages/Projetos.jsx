import CartaoProjeto from '../components/CartaoProjeto'
import Encontro from '../sections/Encontro'

// Lista de projetos. Para adicionar outro, copie um objeto
// e troque os textos e as imagens (que ficam em public/imagens).
const projetos = [
  {
    id: 1,
    titulo: 'Incolor',
    selo: '2 prêmios',
    descricao:
      'Jogo feito em Godot para a Guilda Jam 2026, onde ganhou dois prêmios. Um funcionário de escritório entra numa luta contra a impressora que estragou seu documento: desvie com A e D e soque com espaço antes de acabar impresso.',
    imagens: [
      { src: '/imagens/incolor/tela-inicial.jpg', alt: 'Tela inicial do Incolor' },
      { src: '/imagens/incolor/dialogo.jpg', alt: 'Diálogo da história do Incolor' },
      { src: '/imagens/incolor/luta.jpg', alt: 'Luta contra a impressora no Incolor' },
      { src: '/imagens/incolor/derrota.jpg', alt: 'Tela de derrota do Incolor' },
    ],
    link: 'https://hache-blanc.itch.io/incolor',
    textoLink: 'Jogar no itch.io',
  },
  {
    id: 2,
    titulo: 'Mapa Ceuma',
    descricao:
      'O Mapa Ceuma é um web app pra quem se perde no campus Renascença do CEUMA, em São Luís, seja calouro, veterano ou visitante. Dá pra procurar do jeito que se fala, tipo "perdi meu crachá" ou "onde fica a biblioteca?", e a busca com IA mostra os setores que mais combinam. Ao tocar em "Como chegar", o caminho aparece em passos curtos, com fotos reais e o mapa do prédio. Quem entra com o R.A. pode montar a própria grade em "Minhas aulas" e ver em que sala precisa estar em cada horário. Tem também a agenda de eventos do campus, a lista de setores e QR codes espalhados por pontos de referência, que avisam ao app onde a pessoa está.',
    imagens: [
      { src: '/imagens/mapa-ceuma/login.jpg', alt: 'Tela de entrada do Mapa Ceuma' },
      { src: '/imagens/mapa-ceuma/inicio.jpg', alt: 'Tela inicial com a busca de setores' },
      { src: '/imagens/mapa-ceuma/setor.jpg', alt: 'Detalhes da Central de Atendimento ao Aluno' },
      { src: '/imagens/mapa-ceuma/eventos.jpg', alt: 'Agenda de eventos do campus' },
      { src: '/imagens/mapa-ceuma/como-chegar.jpg', alt: 'Caminho passo a passo com fotos reais' },
      { src: '/imagens/mapa-ceuma/minhas-aulas.jpg', alt: 'Grade de horários em Minhas aulas' },
    ],
    // O arquivo mapa-ceuma.html fica na pasta public, então o endereço começa com /
    link: '/mapa-ceuma.html',
    textoLink: 'Abrir o Mapa Ceuma',
  },
]

// Página "/projetos": o homem e a mulher entrando voando, e um cartão para cada projeto
function Projetos() {
  return (
    <>
      <Encontro />

      <section className="mx-auto max-w-[1040px] py-16">
        <h1 className="mb-10 text-6xl leading-none italic md:text-8xl">Projetos</h1>

        {/* indice % 2 === 1 é verdade no 2º, 4º... projeto: esses ficam invertidos */}
        <div className="flex flex-col gap-20">
          {projetos.map((projeto, indice) => (
            <CartaoProjeto
              key={projeto.id}
              titulo={projeto.titulo}
              selo={projeto.selo}
              descricao={projeto.descricao}
              imagens={projeto.imagens}
              link={projeto.link}
              textoLink={projeto.textoLink}
              invertido={indice % 2 === 1}
            />
          ))}
        </div>
      </section>
    </>
  )
}

export default Projetos

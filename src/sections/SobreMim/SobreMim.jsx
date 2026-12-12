import NomeRecortado from '../../components/NomeRecortado/NomeRecortado'
import './SobreMim.css'

function SobreMim() {
  return (
    <section className="secao sobre">
      {/* Ilustrações de enfeite. alt="" porque são só decoração */}
      <img src="/imagens/sol.png" alt="" className="enfeite sobre-sol" />
      <img src="/imagens/jornal.png" alt="" className="enfeite sobre-jornal" />

      <h1 className="sobre-titulo">
        <NomeRecortado />
      </h1>

      <div className="sobre-conteudo">
        {/* Foto estilo polaroid presa com fita */}
        <figure className="polaroid">
          <span className="fita"></span>
          <img src="/imagens/foto.jpg" alt="Foto de Gabriel Januth" className="polaroid-foto" />
          <figcaption>Gabriel Januth, que sou eu né(eu acho).</figcaption>
        </figure>

        <div className="sobre-texto">
          <div className="bilhete">
            <span className="fita fita-rosa"></span>
            <h2>Sobre mim</h2>
            <p>
              Sou estudante de Engenharia de Computação na Universidade Ceuma,
              esse portfólio é um projeto para a matéria de Interfaces Reativas utilizando prioritariamente React,
              o portfólio foi inspirado em scrapbook que é um estilo que se baseia em colagens e elementos de
              fontes diferentes pra criar esse contraste.
            </p>
          </div>

          {/* Recorte de papel pardo com o que eu estou estudando */}
          <div className="recorte">
            <h2>Agora estou estudando</h2>
            <p>Python, lógica de programação, react, inteligência artificial, edição de vídeos e etc.
            </p>
          </div>
        </div>
      </div>

      <img src="/imagens/nuvem.png" alt="" className="enfeite sobre-nuvem" />
    </section>
  )
}

export default SobreMim

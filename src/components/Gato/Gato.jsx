import './Gato.css'

// Letras recortadas da mesma folha do nome.
// Não tinha "!" na folha, então o último é um "i" de cabeça para baixo.
const miau = ['m', 'i2', 'a3', 'u2', 'exclamacao']

// Gatinho fixo no canto inferior esquerdo da tela, com um balão de fala
function Gato() {
  return (
    <div className="gato">
      <img src="/imagens/gato.png" alt="" className="gato-imagem" />

      <p className="gato-balao" aria-label="miau!">
        {miau.map((letra) => (
          <img key={letra} src={`/imagens/letras/${letra}.png`} alt="" className="gato-letra" />
        ))}
      </p>
    </div>
  )
}

export default Gato

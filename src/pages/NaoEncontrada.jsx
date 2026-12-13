import { Link } from 'react-router'
import Cartao from '../components/Cartao'

// Aparece quando alguém abre um endereço que não existe (path="*" no App)
function NaoEncontrada() {
  return (
    <section className="mx-auto max-w-[1040px] py-24">
      <Cartao className="w-fit -rotate-2">
        <h1 className="mb-3 text-5xl italic">Página não encontrada</h1>
        <p className="mb-4">Esse endereço não existe no portfólio.</p>
        <Link to="/" className="font-mao text-2xl text-vermelho underline underline-offset-4">
          Voltar para o início
        </Link>
      </Cartao>
    </section>
  )
}

export default NaoEncontrada

import { Link } from 'react-router'
import { useTema } from '../contexts/TemaContext'
import Botao from './Botao'

// Os links do menu. Para criar outro, adicione aqui e crie a rota no App.jsx
const links = [
  { para: '/', texto: 'Início' },
  { para: '/projetos', texto: 'Projetos' },
  { para: '/repositorios', texto: 'Repositórios' },
]

// Cabeçalho que aparece em todas as páginas: "Portfólio", menu e botão de tema
function Header() {
  const { tema, alternarTema } = useTema()

  return (
    <header className="mx-auto flex max-w-[1040px] flex-wrap items-center justify-between gap-4 px-6 pt-6">
      <span className="font-mao text-3xl">Portfólio</span>

      <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
        {links.map((link) => (
          // Link do React Router: troca de página sem recarregar o site
          <Link key={link.para} to={link.para} className="font-mao text-2xl hover:text-vermelho">
            {link.texto}
          </Link>
        ))}

        <Botao onClick={alternarTema}>{tema === 'claro' ? 'Tema escuro' : 'Tema claro'}</Botao>
      </nav>
    </header>
  )
}

export default Header

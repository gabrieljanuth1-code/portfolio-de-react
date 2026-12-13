import { Outlet } from 'react-router'
import Header from './Header'
import Footer from './Footer'
import Carrossel from './Carrossel'

// Layout principal: o que se repete em todas as páginas.
// <Outlet /> é o "buraco" onde o React Router coloca a página atual.
function Layout() {
  return (
    <>
      <Header />

      {/* "overflow-x-clip" esconde as figuras enquanto estão fora da tela, antes de entrarem voando */}
      <main className="overflow-x-clip px-6">
        <Outlet />
      </main>

      <Footer />

      {/* O carrossel fica fixo no canto da tela */}
      <Carrossel />
    </>
  )
}

export default Layout

import { Routes, Route } from 'react-router'
import Layout from './components/Layout'
import Inicio from './pages/Inicio'
import Projetos from './pages/Projetos'
import Repositorios from './pages/Repositorios'
import NaoEncontrada from './pages/NaoEncontrada'

// As rotas do site. Todas ficam dentro do Layout (Header + página + Footer).
// path="*" pega qualquer endereço que não existe.
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/projetos" element={<Projetos />} />
        <Route path="/repositorios" element={<Repositorios />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  )
}

export default App

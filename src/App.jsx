import Carrossel from './components/Carrossel/Carrossel'
import Gato from './components/Gato/Gato'
import SobreMim from './sections/SobreMim/SobreMim'
import Mar from './sections/Mar/Mar'
import Encontro from './sections/Encontro/Encontro'
import Projetos from './sections/Projetos/Projetos'
import Contato from './sections/Contato/Contato'
import './App.css'

// Uma página só: as seções ficam uma embaixo da outra
function App() {
  return (
    <>
      <main className="pagina">
        <SobreMim />
        <Mar />
        <Encontro />
        <Projetos />
        <Contato />
      </main>

      {/* O gato fica no fim da página; o carrossel fica fixo no canto da tela */}
      <Gato />
      <Carrossel />
    </>
  )
}

export default App

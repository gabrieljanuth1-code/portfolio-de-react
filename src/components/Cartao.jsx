import Fita from './Fita'

// Cartão base do site: um bilhete de papel creme preso com um pedaço de fita.
// "children" é o que vai dentro do cartão.
// "corDaFita" pode ser "verde" ou "rosa". "className" recebe classes extras (ex.: rotação).
function Cartao({ children, corDaFita = 'verde', className = '' }) {
  return (
    <div className={`relative bg-creme px-8 py-7 shadow-papel ${className}`}>
      <Fita cor={corDaFita} />
      {children}
    </div>
  )
}

export default Cartao

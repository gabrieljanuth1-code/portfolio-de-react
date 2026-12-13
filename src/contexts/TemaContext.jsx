import { createContext, useContext, useEffect, useState } from 'react'

// Context: guarda o tema num lugar só, e qualquer componente do site pode ler ou trocar,
// sem precisar passar props de componente em componente.
const TemaContext = createContext()

// O Provider fica em volta do App inteiro (no main.jsx)
export function TemaProvider({ children }) {
  // Começa com o tema salvo no navegador; se não tiver nada salvo, começa no claro
  const [tema, setTema] = useState(localStorage.getItem('tema') || 'claro')

  // Toda vez que o tema muda:
  useEffect(() => {
    // coloca (ou tira) a classe "dark" no <html>; o index.css troca as cores com ela
    document.documentElement.classList.toggle('dark', tema === 'escuro')
    // e salva a escolha no localStorage, para continuar igual depois de fechar o site
    localStorage.setItem('tema', tema)
  }, [tema])

  function alternarTema() {
    setTema(tema === 'claro' ? 'escuro' : 'claro')
  }

  return <TemaContext.Provider value={{ tema, alternarTema }}>{children}</TemaContext.Provider>
}

// Atalho para usar o tema em qualquer componente: const { tema, alternarTema } = useTema()
export function useTema() {
  return useContext(TemaContext)
}

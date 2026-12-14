// Componente raiz. A página tem uma ordem fixa:
// primeira tela, 01 Projetos, 02 Sobre mim, 03 Contato e rodapé.
import useRevelar from './useRevelar.js'
import Topo from './components/Topo.jsx'
import Hero from './components/Hero.jsx'
import Projetos from './components/Projetos.jsx'
import Sobre from './components/Sobre.jsx'
import Contato from './components/Contato.jsx'
import Rodape from './components/Rodape.jsx'

export default function App() {
  useRevelar()

  return (
    <>
      {/* Atalho para quem navega pelo teclado pular o menu */}
      <a className="pular" href="#projetos">
        Ir para os projetos
      </a>
      <Topo />
      <main className="pagina">
        <Hero />
        <Projetos />
        <Sobre />
        <Contato />
      </main>
      <Rodape />
    </>
  )
}

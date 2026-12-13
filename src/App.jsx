// Componente raiz: barra do topo, primeira tela e a grade de painéis (as "fichas").
// No computador, os painéis ficam em duas colunas (.coluna) que terminam na mesma altura,
// com "Sobre" e "Projetos" ocupando a largura toda. No celular as colunas "desaparecem"
// (display: contents) e a ordem de cada painel é definida por "order" no styles.css.
import Topo from './components/Topo.jsx'
import Hero from './components/Hero.jsx'
import Sobre from './components/Sobre.jsx'
import Experiencia from './components/Experiencia.jsx'
import Certificacoes from './components/Certificacoes.jsx'
import Formacao from './components/Formacao.jsx'
import Contato from './components/Contato.jsx'
import Projetos from './components/Projetos.jsx'
import Habilidades from './components/Habilidades.jsx'
import Rodape from './components/Rodape.jsx'

export default function App() {
  return (
    <>
      {/* Atalho para quem navega pelo teclado pular o menu */}
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Topo />
      <main id="conteudo" className="pagina">
        <Hero />
        <div className="grade">
          <Sobre />
          <div className="coluna">
            <Experiencia />
            <Formacao />
            <Habilidades />
          </div>
          <div className="coluna">
            <Certificacoes />
            <Contato />
          </div>
          <Projetos />
        </div>
      </main>
      <Rodape />
    </>
  )
}

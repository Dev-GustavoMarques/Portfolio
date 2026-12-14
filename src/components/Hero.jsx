// Primeira tela: uma frase grande, um parágrafo curto e dois botões.
import { perfil } from '../data/curriculo.js'

export default function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="chamada">
      <h1 id="chamada">{perfil.chamada}</h1>
      <p>{perfil.apresentacao}</p>
      <div className="botoes">
        <a className="botao" href="#projetos">
          Ver projetos
        </a>
        <a className="botao vazado" href="#sobre">
          Sobre mim
        </a>
      </div>
      {/* Seta que sobe e desce, avisando que há mais conteúdo abaixo */}
      <span className="seta" aria-hidden="true" />
    </section>
  )
}

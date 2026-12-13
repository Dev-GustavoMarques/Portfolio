// Barra fixa no topo: o nome à esquerda (volta ao início) e o menu à direita.
import { navegacao, perfil } from '../data/curriculo.js'

export default function Topo() {
  return (
    <header className="topo">
      <div className="topo-interno">
        <a className="topo-nome" href="#inicio">
          {perfil.nome}
        </a>
        <nav aria-label="Seções da página">
          <ul>
            {navegacao.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.rotulo}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

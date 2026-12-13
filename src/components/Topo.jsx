// Barra fixa no topo: identificação à esquerda, menu no centro e situação à direita.
// O link "Projetos" só aparece no menu se existir pelo menos um projeto em data/projetos.js.
import { navegacao } from '../data/curriculo.js'
import { projetos } from '../data/projetos.js'

export default function Topo() {
  // Monta o menu: insere "Projetos" logo depois de "Formação", se houver projetos.
  const itens = navegacao.flatMap((item) =>
    item.id === 'formacao' && projetos.length > 0
      ? [item, { id: 'projetos', rotulo: 'Projetos' }]
      : [item],
  )

  return (
    <header className="topo">
      <div className="topo-interno">
        <a className="topo-nome" href="#inicio">
          Portfólio · <b>Gustavo Marques</b>
        </a>
        <nav aria-label="Seções da página">
          <ul>
            {itens.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.rotulo}</a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="topo-situacao">Busco oportunidades · São Luís, MA</p>
      </div>
    </header>
  )
}

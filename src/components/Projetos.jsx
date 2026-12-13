// Seção de projetos: filtro por tecnologia + grade de fichas.
// Lê tudo de src/data/projetos.js. Se a lista estiver vazia, a seção inteira não é desenhada.
import { useMemo, useState } from 'react'
import Painel from './Painel.jsx'
import FichaProjeto from './FichaProjeto.jsx'
import { projetos } from '../data/projetos.js'

const TODOS = 'Todos'

export default function Projetos() {
  // "filtro" guarda a tecnologia escolhida; mudar o filtro redesenha só a lista de fichas.
  const [filtro, setFiltro] = useState(TODOS)

  // Lista de botões do filtro: "Todos" + cada tecnologia usada (sem repetir), na ordem em que aparecem.
  const opcoes = useMemo(
    () => [TODOS, ...new Set(projetos.flatMap((p) => p.tecnologias))],
    [],
  )

  // Sem projetos, não mostra a seção (o link do menu também some, veja Topo.jsx).
  if (projetos.length === 0) return null

  const visiveis =
    filtro === TODOS ? projetos : projetos.filter((p) => p.tecnologias.includes(filtro))

  // Se algum projeto for fictício, mostra um aviso para ninguém confundir com projeto real.
  const temFicticio = projetos.some((p) => p.ficticio)

  // O filtro só vale a pena com 3 ou mais projetos; com menos, só atrapalharia.
  const mostrarFiltro = projetos.length >= 3

  return (
    <Painel
      id="projetos"
      titulo="Projetos"
      area="proj"
      aberto
      extra={mostrarFiltro ? `${visiveis.length} de ${projetos.length}` : undefined}
    >
      {temFicticio ? (
        <p className="aviso">
          Os projetos marcados como fictícios são exemplos para demonstrar o layout. Troque os dados
          em src/data/projetos.js.
        </p>
      ) : null}

      {mostrarFiltro ? (
        <div className="filtro" role="group" aria-label="Filtrar projetos por tecnologia">
          {opcoes.map((op) => (
            <button
              key={op}
              type="button"
              className="filtro-botao"
              aria-pressed={filtro === op}
              onClick={() => setFiltro(op)}
            >
              {op}
            </button>
          ))}
        </div>
      ) : null}

      {/* aria-live avisa leitores de tela quando a lista muda depois de filtrar */}
      <div className="fichas" aria-live="polite">
        {visiveis.map((p) => (
          <FichaProjeto key={p.id} projeto={p} />
        ))}
      </div>
    </Painel>
  )
}

// Ficha de UM projeto. Recebe um item de src/data/projetos.js e só desenha; não tem lógica própria.
// Para mudar o conteúdo, edite os dados; para mudar o visual, edite as classes .ficha* no styles.css.

// Botão de link do projeto. Se o endereço não existe (null), mostra um aviso apagado
// em vez de um link quebrado, e leitores de tela o anunciam como indisponível.
function LinkProjeto({ url, rotulo, nomeProjeto }) {
  if (!url) {
    return (
      <span className="ficha-link desligado" aria-disabled="true">
        {rotulo} indisponível
      </span>
    )
  }
  return (
    <a className="ficha-link" href={url} target="_blank" rel="noopener noreferrer">
      {rotulo}
      <span className="so-leitor"> de {nomeProjeto} (abre em nova aba)</span>
    </a>
  )
}

export default function FichaProjeto({ projeto }) {
  const { nome, status, ano, resumo, tecnologias, destaques = [], links = {}, ficticio } = projeto

  return (
    <article className="ficha">
      {/* Barra superior da ficha: situação do projeto e, se for o caso, o selo "Fictício" */}
      <header className="ficha-topo">
        {/* data-status escolhe o símbolo da situação no CSS (cheio, vazado ou tracejado) */}
        <span className="ficha-status" data-status={status}>
          {status}
        </span>
        {ficticio ? <span className="selo">Fictício</span> : null}
      </header>

      <h3 className="ficha-nome">{nome}</h3>
      <p className="ficha-resumo">{resumo}</p>

      <dl className="ficha-dados">
        <div>
          <dt>Ano</dt>
          <dd>{ano}</dd>
        </div>
        <div>
          <dt>Stack</dt>
          <dd>
            <ul className="tags">
              {tecnologias.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>

      {destaques.length > 0 ? (
        <ul className="marcadores">
          {destaques.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      ) : null}

      <div className="ficha-links">
        <LinkProjeto url={links.codigo} rotulo="Código" nomeProjeto={nome} />
        <LinkProjeto url={links.demo} rotulo="Demo" nomeProjeto={nome} />
      </div>
    </article>
  )
}

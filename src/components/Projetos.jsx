// 01 · Trabalhos: um bloco por projeto, com a captura de tela de um lado e o texto do outro.
// Lê tudo de src/data/projetos.js.
import Secao from './Secao.jsx'
import { projetos } from '../data/projetos.js'

// Botão que abre um endereço em nova aba. Sem endereço (null), não aparece.
function Link({ url, rotulo, projeto }) {
  if (!url) return null
  return (
    <a className="botao vazado" href={url} target="_blank" rel="noopener noreferrer">
      {rotulo} ↗<span className="so-leitor"> de {projeto} (abre em nova aba)</span>
    </a>
  )
}

export default function Projetos() {
  return (
    <Secao id="projetos" rotulo="01 · Trabalhos" titulo="Projetos">
      {projetos.map((p) => (
        <article className="projeto" key={p.id}>
          {p.imagem ? (
            // width e height reservam o espaço e evitam que a página "pule" ao carregar
            <img src={p.imagem.src} alt={p.imagem.alt} width="1280" height="800" loading="lazy" />
          ) : null}
          <div className="projeto-texto">
            <p className="projeto-status">
              {p.status} · {p.ano}
            </p>
            <h3>{p.nome}</h3>
            <p className="projeto-resumo">{p.resumo}</p>
            <ul className="marcadores">
              {p.destaques?.map((d) => (
                <li key={d}>{d}</li>
              ))}
              <li>
                <strong>Stack</strong> {p.tecnologias.join(' · ')}
              </li>
            </ul>
            {p.nota ? <p className="projeto-nota">{p.nota}</p> : null}
            <div className="botoes">
              <Link url={p.links.demo} rotulo="Ver no ar" projeto={p.nome} />
              <Link url={p.links.codigo} rotulo="Código" projeto={p.nome} />
            </div>
          </div>
        </article>
      ))}
    </Secao>
  )
}

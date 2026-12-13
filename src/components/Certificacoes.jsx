import Painel from './Painel.jsx'
import { certificacoes } from '../data/curriculo.js'

export default function Certificacoes() {
  return (
    <Painel id="certificacoes" titulo="Certificações" area="cert">
      <ul className="certs">
        {certificacoes.map((c) => (
          <li key={c.titulo}>
            <span className="cert-data">{c.data}</span>
            <div>
              <strong>{c.titulo}</strong>
              <span className="cert-emissor">{c.emissor}</span>
              {c.descricao ? <p className="cert-descricao">{c.descricao}</p> : null}
              {c.link ? (
                <a className="link" href={c.link} target="_blank" rel="noopener noreferrer">
                  Ver certificado
                  <span className="so-leitor"> de {c.titulo} (abre em nova aba)</span>
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </Painel>
  )
}

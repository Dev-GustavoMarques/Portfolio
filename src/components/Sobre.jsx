// 02 · Sobre mim: apresentação em texto, habilidades por grupo e certificações.
import Secao from './Secao.jsx'
import { perfil, sobre, habilidades, idiomas, certificacoes } from '../data/curriculo.js'

export default function Sobre() {
  const grupos = [...habilidades, { grupo: 'Idiomas', itens: idiomas }]

  return (
    <Secao id="sobre" rotulo="02 · Sobre mim" titulo={`Olá, eu sou o ${perfil.primeiroNome}`}>
      <p className="subtitulo">{perfil.subtitulo}</p>

      <div className={perfil.foto ? 'sobre com-foto revelar' : 'sobre revelar'}>
        <div>
          {sobre.map((paragrafo) => (
            <p key={paragrafo}>{paragrafo}</p>
          ))}

          <dl className="habilidades">
            {grupos.map((g) => (
              <div key={g.grupo}>
                <dt>{g.grupo}</dt>
                <dd>{g.itens.join(' · ')}</dd>
              </div>
            ))}
          </dl>

          {/* <details> abre e fecha sem JavaScript */}
          <details className="certificacoes">
            <summary>Certificações ({certificacoes.length})</summary>
            <ul>
              {certificacoes.map((c) => (
                <li key={c.titulo}>
                  <strong>{c.titulo}</strong>
                  <span>
                    {c.emissor} · {c.data}
                  </span>
                  {c.link ? (
                    <a href={c.link} target="_blank" rel="noopener noreferrer">
                      Ver certificado ↗
                      <span className="so-leitor"> de {c.titulo} (abre em nova aba)</span>
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </details>
        </div>

        {perfil.foto ? (
          <img src={perfil.foto} alt={`Foto de ${perfil.nome}`} width="354" height="472" />
        ) : null}
      </div>
    </Secao>
  )
}

// Primeira tela: nome, cargo e um "leitor" com três números do currículo.
// Animação principal (só CSS, veja styles.css): os três indicadores "ligam" um por vez,
// com um brilho âmbar que se apaga, como um painel sendo inicializado.
import { perfil, certificacoes } from '../data/curriculo.js'
import { projetos } from '../data/projetos.js'

export default function Hero() {
  // Os números vêm dos dados; nada é digitado à mão aqui. Ao adicionar uma certificação ou
  // um projeto nos arquivos de dados, o indicador correspondente sobe sozinho.
  const indicadores = [
    { rotulo: 'Experiência desde', valor: perfil.experienciaDesde },
    { rotulo: 'Certificações', valor: String(certificacoes.length).padStart(2, '0') },
    { rotulo: 'Projetos', valor: String(projetos.length).padStart(2, '0') },
  ]

  return (
    <section className="hero" id="inicio" aria-labelledby="nome">
      <div>
        <h1 id="nome">
          {/* Cada palavra em sua linha, mas lida como "Gustavo Marques" */}
          {perfil.nome.split(' ').map((p, i, todas) => (
            <span key={p}>
              {p}
              {i < todas.length - 1 ? ' ' : null}
            </span>
          ))}
        </h1>
        <p className="hero-papel">{perfil.titulo}</p>
        <p className="hero-tec">{perfil.tecnologias.replaceAll(', ', ' · ')}</p>
      </div>

      <ul className="leitura" aria-label="Resumo em números">
        {indicadores.map((ind, i) => (
          <li key={ind.rotulo} style={{ '--i': i }}>
            <span className="leitura-rotulo">{ind.rotulo}</span>
            <strong>{ind.valor}</strong>
          </li>
        ))}
      </ul>
    </section>
  )
}

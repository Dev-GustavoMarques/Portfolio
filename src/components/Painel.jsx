// Moldura reutilizável de cada seção: uma "ficha" com barra de título em âmbar.
// "area" escolhe o lugar do painel na grade (classe .a-<area> no CSS).
// "extra" é um texto opcional mostrado à direita da barra (por exemplo, a contagem de projetos).
// "aberto" tira a moldura do painel e deixa só a barra de título; usado em Projetos, para que
// as fichas fiquem alinhadas com as colunas dos painéis de cima.
export default function Painel({ id, titulo, area, extra, aberto = false, children }) {
  const idTitulo = `${id}-titulo`

  return (
    <section
      className={`painel a-${area}${aberto ? ' aberto' : ''}`}
      id={id}
      aria-labelledby={idTitulo}
    >
      <div className="painel-barra">
        <h2 id={idTitulo}>{titulo}</h2>
        {extra ? <span className="painel-extra">{extra}</span> : null}
      </div>
      <div className="painel-corpo">{children}</div>
    </section>
  )
}

// Uma linha "RÓTULO  valor" da ficha. O valor entra pelo "children" (texto, link, lista...).
// "empilhar" faz o rótulo ficar acima do valor em telas pequenas (para rótulos longos).
export function Campo({ rotulo, empilhar = false, children }) {
  return (
    <div className={`campo${empilhar ? ' empilhar' : ''}`}>
      <span className="campo-rotulo">{rotulo}</span>
      <div className="campo-valor">{children}</div>
    </div>
  )
}

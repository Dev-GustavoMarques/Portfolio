// Moldura das seções numeradas: um rótulo pequeno ("01 · Trabalhos") e o título grande.
export default function Secao({ id, rotulo, titulo, children }) {
  return (
    <section className="secao" id={id} aria-labelledby={`${id}-titulo`}>
      <div className="revelar">
        <p className="secao-rotulo">{rotulo}</p>
        <h2 id={`${id}-titulo`}>{titulo}</h2>
      </div>
      {children}
    </section>
  )
}

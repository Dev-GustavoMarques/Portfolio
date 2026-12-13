// Desenhos simples feitos só com HTML e CSS para dar uma ideia de cada projeto.
// Não são capturas de tela, por isso levam a etiqueta "ilustração".
const DESENHOS = {
  // Sistema de assistência: o caminho de uma ordem de serviço
  ordens: (
    <div className="il-fluxo">
      <span>entrada</span>
      <i />
      <span>conserto</span>
      <i />
      <span>entrega</span>
    </div>
  ),
  // PokéGuia: campo de busca e fichas de resultado
  busca: (
    <div className="il-busca">
      <span>nome ou número</span>
      <div>
        <i />
        <i />
        <i />
      </div>
    </div>
  ),
}

export default function Ilustracao({ tipo }) {
  return (
    // aria-hidden: o desenho é enfeite; o texto ao lado já explica o projeto
    <div className="ilustracao" aria-hidden="true">
      {DESENHOS[tipo]}
      <small>ilustração</small>
    </div>
  )
}

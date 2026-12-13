import Painel, { Campo } from './Painel.jsx'
import { habilidades } from '../data/curriculo.js'

export default function Habilidades() {
  return (
    <Painel id="habilidades" titulo="Habilidades" area="hab">
      {habilidades.map((g) => (
        <Campo key={g.grupo} rotulo={g.grupo} empilhar>
          <ul className="tags">
            {g.itens.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Campo>
      ))}
    </Painel>
  )
}

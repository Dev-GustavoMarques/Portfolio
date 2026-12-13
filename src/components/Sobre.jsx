import Painel from './Painel.jsx'
import { sobre } from '../data/curriculo.js'

export default function Sobre() {
  return (
    <Painel id="sobre" titulo="Sobre" area="sobre">
      <p className="sobre">{sobre}</p>
    </Painel>
  )
}

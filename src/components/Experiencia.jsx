import Painel, { Campo } from './Painel.jsx'
import { experiencia } from '../data/curriculo.js'

export default function Experiencia() {
  return (
    <Painel id="experiencia" titulo="Experiência" area="exp">
      <Campo rotulo="Cargo">{experiencia.cargo}</Campo>
      <Campo rotulo="Empresa">{experiencia.empresa}</Campo>
      <Campo rotulo="Período">{experiencia.periodo}</Campo>
      <Campo rotulo="Regime">{experiencia.regime}</Campo>
      <Campo rotulo="Local">{experiencia.local}</Campo>

      <p className="painel-texto">{experiencia.resumo}</p>
      <ul className="marcadores">
        {experiencia.topicos.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </Painel>
  )
}

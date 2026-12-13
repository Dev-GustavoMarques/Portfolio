import Painel, { Campo } from './Painel.jsx'
import { formacao } from '../data/curriculo.js'

export default function Formacao() {
  return (
    <Painel id="formacao" titulo="Formação" area="form">
      <Campo rotulo="Curso">{formacao.curso}</Campo>
      <Campo rotulo="Instituição">{formacao.instituicao}</Campo>
      <Campo rotulo="Período">{formacao.periodo}</Campo>
    </Painel>
  )
}

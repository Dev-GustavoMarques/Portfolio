// Contatos e botão de baixar o currículo. Cada contato é um link de verdade.
import Painel, { Campo } from './Painel.jsx'
import { contatos, perfil } from '../data/curriculo.js'

export default function Contato() {
  return (
    <Painel id="contato" titulo="Contato" area="cont">
      {contatos.map((c) => (
        <Campo key={c.id} rotulo={c.rotulo}>
          <a
            className="link"
            href={c.href}
            {...(c.externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {c.valor}
            {c.externo ? <span className="so-leitor"> (abre em nova aba)</span> : null}
          </a>
        </Campo>
      ))}
      {/* .acao empurra o botão para o fim do painel, alinhando-o com o fim da coluna ao lado */}
      <div className="acao">
        <a className="botao" href={perfil.curriculo.arquivo} download={perfil.curriculo.nomeDownload}>
          Baixar currículo (PDF)
        </a>
      </div>
    </Painel>
  )
}

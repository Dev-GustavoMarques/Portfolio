// 03 · Fale comigo: um botão por contato.
import Secao from './Secao.jsx'
import { contatos, perfil } from '../data/curriculo.js'

export default function Contato() {
  return (
    <Secao id="contato" rotulo="03 · Fale comigo" titulo="Contato">
      <div className="botoes">
        {contatos.map((c) => (
          <a
            key={c.id}
            className="botao vazado"
            href={c.href}
            {...(c.externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {/* No e-mail e no telefone, mostra o endereço ou número; nos outros, o nome */}
            {c.id === 'email' || c.id === 'telefone' ? c.valor : c.rotulo}
            {c.externo ? <span className="so-leitor"> (abre em nova aba)</span> : null}
          </a>
        ))}
      </div>
      <p className="atualizado">Atualizado em {perfil.atualizadoEm}</p>
    </Secao>
  )
}

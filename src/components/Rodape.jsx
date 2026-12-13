import { perfil } from '../data/curriculo.js'

export default function Rodape() {
  return (
    <footer className="rodape">
      <p>
        © {perfil.ano} {perfil.nome}
      </p>
    </footer>
  )
}

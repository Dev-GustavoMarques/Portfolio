import { perfil } from '../data/curriculo.js'

export default function Rodape() {
  return (
    <footer className="rodape">
      <p>Atualizado em {perfil.atualizadoEm}</p>
    </footer>
  )
}

// Faz os elementos com a classe "revelar" surgirem de baixo para cima quando entram na tela.
// Quando saem por completo, voltam ao estado inicial e animam de novo na próxima vez.
import { useLayoutEffect } from 'react'

export default function useRevelar() {
  // useLayoutEffect roda antes de a tela ser desenhada, então nada "pisca" antes de sumir
  useLayoutEffect(() => {
    // Navegador sem suporte: não esconde nada
    if (!('IntersectionObserver' in window)) return

    const raiz = document.documentElement
    raiz.classList.add('animar') // só com essa classe o CSS esconde os elementos

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          // Aparece com 12% visível; só some quando sai totalmente (evita piscar na borda)
          if (e.intersectionRatio >= 0.12) e.target.classList.add('visivel')
          else if (!e.isIntersecting) e.target.classList.remove('visivel')
        })
      },
      { threshold: [0, 0.12] },
    )
    document.querySelectorAll('.revelar').forEach((el) => observador.observe(el))

    // Limpeza quando o componente sai da tela
    return () => {
      observador.disconnect()
      raiz.classList.remove('animar')
    }
  }, [])
}

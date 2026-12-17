import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefereMenosMovimento } from '../utils/movimento'

gsap.registerPlugin(ScrollTrigger)

/**
 * Entrada suave dos blocos de uma seção quando eles aparecem na tela.
 * Basta marcar no JSX, dentro do elemento do `ref`:
 *   data-revelar   → o bloco sobe e aparece (em sequência com os vizinhos)
 *   data-desenhar  → em um <svg>: os traços são "desenhados" (use pathLength="1" nos traços)
 * Sem JS ou com "reduzir movimento", tudo já aparece pronto.
 */
export function useRevelarAoRolar(ref) {
  useLayoutEffect(() => {
    const raiz = ref.current
    if (!raiz || prefereMenosMovimento()) return undefined

    const ctx = gsap.context(() => {
      const blocos = raiz.querySelectorAll('[data-revelar]')
      if (blocos.length) {
        gsap.set(blocos, { autoAlpha: 0, y: 32 })
        ScrollTrigger.batch(blocos, {
          start: 'top 88%',
          once: true,
          onEnter: (lote) =>
            gsap.to(lote, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.12, overwrite: true }),
        })
      }

      raiz.querySelectorAll('[data-desenhar]').forEach((svg) => {
        const tracos = svg.querySelectorAll('[pathLength]')
        gsap.set(tracos, { strokeDasharray: 1, strokeDashoffset: 1 })
        gsap.to(tracos, {
          strokeDashoffset: 0,
          duration: 1.4,
          ease: 'power2.inOut',
          stagger: 0.15,
          scrollTrigger: { trigger: svg, start: 'top 85%', once: true },
        })
      })
    }, raiz)

    return () => ctx.revert()
  }, [ref])
}

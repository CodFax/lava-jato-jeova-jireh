import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefereMenosMovimento } from '../../../utils/movimento'
import { SHORT_QUERY } from './styles'

gsap.registerPlugin(ScrollTrigger)

// Posição dos arcos: -0.2 = ainda antes da frente do carro, 1.2 = já passou da traseira.
const ANTES = -0.2
const DEPOIS = 1.2

/*
 * Roteiro da cena. A linha do tempo vai de 0 a 1 (= a rolagem da seção inteira).
 * Cada item anima uma variável CSS de `de` até `ate`, começando em `inicio` e durando `duracao`.
 */
const ROTEIRO = [
  { variavel: '--p', de: 0, ate: 1, inicio: 0, duracao: 1 }, // progresso geral (luz, chão, letreiro)
  { variavel: '--x1', de: ANTES, ate: DEPOIS, inicio: 0.02, duracao: 0.4 }, // arco 1: água
  { variavel: '--x2', de: ANTES, ate: DEPOIS, inicio: 0.24, duracao: 0.4 }, // arco 2: espuma
  { variavel: '--x3', de: ANTES, ate: DEPOIS, inicio: 0.46, duracao: 0.4 }, // arco 3: brilho
  { variavel: '--g', de: 0, ate: 1, inicio: 0.88, duracao: 0.12 }, // reflexo final na lataria
]

/**
 * Liga a rolagem às variáveis CSS da cena (ver styles.js).
 * Sem JS, com "reduzir movimento" ou em tela muito baixa, a cena já começa no estado final.
 */
export function useAnimacaoTunel(ref) {
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefereMenosMovimento() || window.matchMedia(SHORT_QUERY).matches) return undefined

    const ctx = gsap.context(() => {
      const linhaDoTempo = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
      })
      // fromTo (início e fim explícitos): quando a página é recalculada (invalidateOnRefresh),
      // o GSAP não pode "ler" o estado final como se fosse o início.
      ROTEIRO.forEach(({ variavel, de, ate, inicio, duracao }) => {
        linhaDoTempo.fromTo(el, { [variavel]: de }, { [variavel]: ate, duration: duracao, immediateRender: true }, inicio)
      })
    }, el)

    return () => ctx.revert()
  }, [ref])
}

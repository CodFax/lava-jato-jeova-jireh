// LEGADO — direção "Neon Noturno" (até 17/12/2026).
// Não é mais usado na Landing: foi substituído na direção "Túnel de Lavagem" (ver docs/direcao-criativa.md).
// Mantido de propósito, sem alterações, para consulta ou para voltar atrás. Não apagar sem combinar com o responsável.

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Button from '../../Button'
import Eyebrow from '../../Eyebrow'
import carroSujo from '../../../assets/images/hero/carro-sujo.webp'
import carroLimpo from '../../../assets/images/hero/carro-limpo.webp'
import { MENSAGEM_WHATSAPP_PADRAO } from '../../../constants/negocio'
import { formatarPreco } from '../../../utils/formatters'
import { linkWhatsApp } from '../../../utils/whatsapp'
import {
  SHORT_QUERY, Wrap, Stage, Inner, Copy, Title, WordSwap, Lead, Prices, Actions, Scene, Sweep, Hint,
} from './styles'

gsap.registerPlugin(ScrollTrigger)

const LARGURA_FOTO = 856
const ALTURA_FOTO = 283

const nomeCurto = (servico) => servico.name.replace(/^Lavagem de /i, '').replace(/^./, (c) => c.toUpperCase())

/**
 * Cena principal: ao rolar, uma linha de luz passa pelo carro e revela o mesmo carro limpo.
 * A rolagem não é sequestrada: a seção só fica "presa" (sticky) por ~1 tela.
 */
export default function HeroSection({ servicos }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (window.matchMedia(`(prefers-reduced-motion: reduce), ${SHORT_QUERY}`).matches) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { '--p': 0 },
        {
          '--p': 1,
          ease: 'none',
          immediateRender: true,
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * 0.95)}`,
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        },
      )
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <Wrap ref={ref} id="inicio" aria-label="Apresentação">
      <Stage>
        <Inner>
          <Copy>
            <Eyebrow>Juiz de Fora · Bairro Democrata</Eyebrow>
            <Title>
              Seu carro e sua moto{' '}
              <WordSwap>
                <span className="dirty" aria-hidden="true">sujos.</span>
                <span className="clean">brilhando.</span>
              </WordSwap>
            </Title>
            <Lead>Lavagem de carro e de moto. Escolha o dia e o horário aqui mesmo, sem precisar esperar resposta.</Lead>
            <Prices aria-label="Preços">
              {servicos.map((s) => (
                <li key={s.id}>
                  {nomeCurto(s)} <b>{formatarPreco(s.price_cents)}</b>
                </li>
              ))}
            </Prices>
            <Actions>
              <Button href="#agendar">Agendar serviço</Button>
              <Button variant="ghost" href={linkWhatsApp(MENSAGEM_WHATSAPP_PADRAO)} external>
                Chamar no WhatsApp
              </Button>
            </Actions>
          </Copy>

          <Scene>
            <img
              src={carroSujo}
              width={LARGURA_FOTO}
              height={ALTURA_FOTO}
              alt="Carro sedã preto coberto de barro"
              fetchPriority="high"
            />
            <img
              className="clean"
              src={carroLimpo}
              width={LARGURA_FOTO}
              height={ALTURA_FOTO}
              alt="O mesmo carro depois da lavagem, limpo e brilhando"
            />
            <Sweep aria-hidden="true" />
          </Scene>
        </Inner>
        <Hint aria-hidden="true">Role para lavar ↓</Hint>
      </Stage>
    </Wrap>
  )
}

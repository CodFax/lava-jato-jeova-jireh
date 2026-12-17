import { useRef } from 'react'
import Button from '../../Button'
import Eyebrow from '../../Eyebrow'
import { MENSAGEM_WHATSAPP_PADRAO } from '../../../constants/negocio'
import { formatarPreco, nomeCurtoServico } from '../../../utils/formatters'
import { linkWhatsApp } from '../../../utils/whatsapp'
import CenaCarro from './CenaCarro'
import Estacoes from './Estacoes'
import { useAnimacaoTunel } from './useAnimacaoTunel'
import { Wrap, Stage, Fundo, Inner, Topo, Title, WordSwap, Base, Lead, Prices, Actions, Hint } from './styles'

/**
 * Abertura do site (direção "Túnel de Lavagem", ver docs/direcao-criativa.md).
 * Ao rolar, o carro sujo atravessa três arcos de luz (água → espuma → brilho) e sai limpo.
 * A rolagem não é sequestrada: a cena só fica presa (sticky) enquanto a seção passa,
 * e os botões de agendar estão visíveis desde o primeiro instante.
 */
export default function TunelSection({ servicos }) {
  const ref = useRef(null)
  useAnimacaoTunel(ref)

  return (
    <Wrap ref={ref} id="inicio" aria-label="Apresentação">
      <Stage>
        <Fundo aria-hidden="true">
          <span className="letreiro">Jeová Jireh</span>
          <span className="chao" />
        </Fundo>

        <Inner>
          <Topo>
            <Eyebrow>Juiz de Fora · Bairro Democrata</Eyebrow>
            <Title>
              Seu carro e sua moto{' '}
              <WordSwap>
                <span className="sujo" aria-hidden="true">sujos.</span>
                <span className="limpo">brilhando.</span>
              </WordSwap>
            </Title>
          </Topo>

          <CenaCarro />
          <Estacoes />

          <Base>
            <Lead>Lavagem de carro e de moto. Escolha o dia e o horário aqui mesmo, sem precisar esperar resposta.</Lead>
            <div className="oferta">
              <Prices aria-label="Preços">
                {servicos.map((s) => (
                  <li key={s.id}>
                    {nomeCurtoServico(s)} <b>{formatarPreco(s.price_cents)}</b>
                  </li>
                ))}
              </Prices>
              <Actions>
                <Button href="#agendar">Agendar serviço</Button>
                <Button variant="ghost" href={linkWhatsApp(MENSAGEM_WHATSAPP_PADRAO)} external>
                  Chamar no WhatsApp
                </Button>
              </Actions>
            </div>
          </Base>
        </Inner>

        <Hint aria-hidden="true">Role para lavar ↓</Hint>
      </Stage>
    </Wrap>
  )
}

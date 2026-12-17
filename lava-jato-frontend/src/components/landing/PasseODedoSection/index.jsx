import { useState } from 'react'
import Button from '../../Button'
import Eyebrow from '../../Eyebrow'
import { FOTO_CARRO, SIZES_CARRO, srcSetCarro } from '../../../assets/images/carro'
import { MENSAGEM_WHATSAPP_PADRAO } from '../../../constants/negocio'
import { formatarPreco, nomeCurtoServico } from '../../../utils/formatters'
import { linkWhatsApp } from '../../../utils/whatsapp'
import { LIMITE_CONCLUSAO, useLimparComDedo } from './useLimparComDedo'
import { Section, Inner, Head, Palco, DedoGuia, Painel, Medidor, Final, Oferta, Prices, Actions } from './styles'

const fotoSujaParaEstaTela = () => (window.innerWidth <= 720 ? FOTO_CARRO.sujo640 : FOTO_CARRO.sujo)

/**
 * Abertura do site (direção "Passe o Dedo", ver docs/direcao-criativa.md).
 * O visitante limpa o carro com o dedo (ou mouse). O gesto é opcional: "Limpar tudo" chega
 * ao mesmo resultado, e os preços e botões de agendar ficam visíveis desde o primeiro instante.
 */
export default function PasseODedoSection({ servicos }) {
  const [urlFotoSuja] = useState(fotoSujaParaEstaTela)
  const { canvasRef, progresso, terminou, interagiu, pronto, limparTudo, sujarDeNovo } = useLimparComDedo(urlFotoSuja)
  const { largura, altura, sujo, sujo640, limpo, limpo640 } = FOTO_CARRO

  return (
    <Section id="inicio" aria-labelledby="inicio-titulo">
      <Inner>
        <Head>
          <Eyebrow>Juiz de Fora · Bairro Democrata</Eyebrow>
          <h1 id="inicio-titulo">Passe o dedo e lave</h1>
          <p className="descricao">Lavagem de carro e de moto. Arraste sobre o carro e veja a diferença; depois, escolha o dia e o horário aqui mesmo.</p>
        </Head>

        {/* Camadas: carro limpo (fundo) → foto suja até o canvas ficar pronto → canvas que o dedo apaga. */}
        <Palco $terminou={terminou}>
          <img
            src={limpo}
            srcSet={srcSetCarro(limpo, limpo640)}
            sizes={SIZES_CARRO}
            width={largura}
            height={altura}
            alt="Carro preto limpo, depois da lavagem"
          />
          {!pronto && (
            <img
              src={sujo}
              srcSet={srcSetCarro(sujo, sujo640)}
              sizes={SIZES_CARRO}
              width={largura}
              height={altura}
              alt="O mesmo carro coberto de barro, antes da lavagem"
              fetchpriority="high" // minúsculo: o React 18 não conhece fetchPriority e avisaria no console
            />
          )}
          <canvas ref={canvasRef} aria-hidden="true" />
          {pronto && !interagiu && <DedoGuia aria-hidden="true">arraste</DedoGuia>}
        </Palco>

        <Painel>
          {terminou ? (
            <Final role="status">Ficou assim? Agende o seu.</Final>
          ) : (
            <Medidor aria-hidden="true" style={{ '--limpo': Math.min(1, progresso / LIMITE_CONCLUSAO) }}>
              <span className="trilho"><span className="nivel" /></span>
              {`${Math.round(progresso * 100)}% limpo`}
            </Medidor>
          )}
          {terminou ? (
            <Button variant="small" onClick={sujarDeNovo}>Sujar de novo</Button>
          ) : (
            <Button variant="small" onClick={limparTudo}>Limpar tudo</Button>
          )}
        </Painel>

        <Oferta>
          <Prices aria-label="Preços">
            {servicos.map((s) => (
              <li key={s.id}>
                {nomeCurtoServico(s)} <b>{formatarPreco(s.price_cents)}</b>
              </li>
            ))}
          </Prices>
          <Actions $destaque={terminou}>
            <Button className="agendar" href="#agendar">Agendar serviço</Button>
            <Button variant="ghost" href={linkWhatsApp(MENSAGEM_WHATSAPP_PADRAO)} external>
              Chamar no WhatsApp
            </Button>
          </Actions>
        </Oferta>
      </Inner>
    </Section>
  )
}

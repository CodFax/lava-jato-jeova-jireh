import { useRef, useState } from 'react'
import Button from '../../Button'
import Container from '../../Container'
import Eyebrow from '../../Eyebrow'
import { FOTO_CARRO, SIZES_CARRO, srcSetCarro } from '../../../assets/images/carro'
import { useRevelarAoRolar } from '../../../hooks/useRevelarAoRolar'
import { LIMITE_CONCLUSAO, useLimparComDedo } from './useLimparComDedo'
import { Section, Head, Palco, DedoGuia, Painel, Medidor, Final } from './styles'

const fotoSujaParaEstaTela = () => (window.innerWidth <= 720 ? FOTO_CARRO.sujo640 : FOTO_CARRO.sujo)

/**
 * "Passe o dedo": o visitante limpa o carro com o dedo (ou mouse) logo depois do túnel.
 * O gesto é opcional: o botão "Limpar tudo" chega ao mesmo resultado, e o agendamento
 * nunca depende desta brincadeira.
 */
export default function PasseODedoSection() {
  const ref = useRef(null)
  useRevelarAoRolar(ref)
  const [urlFotoSuja] = useState(fotoSujaParaEstaTela)
  const { canvasRef, progresso, terminou, interagiu, limparTudo, sujarDeNovo } = useLimparComDedo(urlFotoSuja)
  const { largura, altura, limpo, limpo640 } = FOTO_CARRO

  return (
    <Section ref={ref} id="experimente" aria-labelledby="experimente-titulo">
      <Container>
        <Head data-revelar>
          <Eyebrow>Sua vez</Eyebrow>
          <h2 id="experimente-titulo">Passe o dedo e lave</h2>
          <p>Arraste o dedo (ou o mouse) sobre o carro e veja a diferença de uma lavagem.</p>
        </Head>

        <Palco data-revelar $terminou={terminou}>
          <img
            src={limpo}
            srcSet={srcSetCarro(limpo, limpo640)}
            sizes={SIZES_CARRO}
            width={largura}
            height={altura}
            alt="Carro preto limpo, depois da lavagem"
            loading="lazy"
          />
          <canvas ref={canvasRef} aria-hidden="true" />
          {!interagiu && <DedoGuia aria-hidden="true">arraste</DedoGuia>}
        </Palco>

        <Painel>
          <Medidor aria-hidden="true" style={{ '--limpo': Math.min(1, progresso / LIMITE_CONCLUSAO) }}>
            <span className="trilho"><span className="nivel" /></span>
            {terminou ? 'Limpo!' : `${Math.round(progresso * 100)}% limpo`}
          </Medidor>
          {terminou ? (
            <Button variant="small" onClick={sujarDeNovo}>Sujar de novo</Button>
          ) : (
            <Button variant="small" onClick={limparTudo}>Limpar tudo</Button>
          )}
        </Painel>

        {terminou && (
          <Final role="status">
            <p>Ficou assim? Agende o seu.</p>
            <Button href="#agendar">Agendar lavagem</Button>
          </Final>
        )}
      </Container>
    </Section>
  )
}

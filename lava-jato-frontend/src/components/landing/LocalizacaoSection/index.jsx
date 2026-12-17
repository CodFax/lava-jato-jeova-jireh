import { useRef } from 'react'
import Button from '../../Button'
import Container from '../../Container'
import Eyebrow from '../../Eyebrow'
import { NEGOCIO, MAPS_URL, MENSAGEM_WHATSAPP_PADRAO } from '../../../constants/negocio'
import { useRevelarAoRolar } from '../../../hooks/useRevelarAoRolar'
import { linkWhatsApp } from '../../../utils/whatsapp'
import MapaIlustrado from './MapaIlustrado'
import { Section, Grid, Block, Actions } from './styles'

export default function LocalizacaoSection() {
  const ref = useRef(null)
  useRevelarAoRolar(ref)

  return (
    // antes (Neon Noturno): <Section id="onde" aria-labelledby="onde-titulo">
    <Section ref={ref} id="onde" aria-labelledby="onde-titulo">
      <Container>
        <Grid>
          {/* antes (Neon Noturno): <Block> (os botões ficavam na 2ª coluna, fora do bloco) */}
          <Block data-revelar>
            <Eyebrow>Onde estamos</Eyebrow>
            <h2 id="onde-titulo">Venha até a gente</h2>
            <address>
              {NEGOCIO.endereco}
              <br />
              {NEGOCIO.cidade}
            </address>
            <p>Dúvidas ou quer falar com a gente? Chame no WhatsApp: {NEGOCIO.whatsappExibicao}.</p>
            <Actions>
              <Button href={MAPS_URL} external>Abrir no Google Maps</Button>
              <Button variant="ghost" href={linkWhatsApp(MENSAGEM_WHATSAPP_PADRAO)} external>WhatsApp</Button>
              {NEGOCIO.instagramUrl && (
                <Button variant="ghost" href={NEGOCIO.instagramUrl} external>Instagram</Button>
              )}
            </Actions>
          </Block>
          <div data-revelar>
            <MapaIlustrado />
          </div>
          {/* antes (Neon Noturno):
          <Actions>
            <Button href={MAPS_URL} external>Abrir no Google Maps</Button>
            <Button variant="ghost" href={linkWhatsApp(MENSAGEM_WHATSAPP_PADRAO)} external>WhatsApp</Button>
            {NEGOCIO.instagramUrl && (
              <Button variant="ghost" href={NEGOCIO.instagramUrl} external>Instagram</Button>
            )}
          </Actions>
          */}
        </Grid>
      </Container>
    </Section>
  )
}

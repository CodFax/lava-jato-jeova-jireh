import { useRef } from 'react'
import Button from '../../Button'
import Container from '../../Container'
import Eyebrow from '../../Eyebrow'
import { useRevelarAoRolar } from '../../../hooks/useRevelarAoRolar'
import { formatarPreco } from '../../../utils/formatters'
import { IconeCarro, IconeMoto } from './icons'
// antes (Neon Noturno): import { Section, Head, Grid, Card, Price } from './styles'
import { Section, Head, Grid, Card, Midia, Price, Detalhes } from './styles'

export default function ServicosSection({ servicos, onAgendar }) {
  const ref = useRef(null)
  useRevelarAoRolar(ref)

  return (
    <Section ref={ref} id="servicos" aria-labelledby="servicos-titulo">
      <Container>
        <Head data-revelar>
          <Eyebrow>Serviços</Eyebrow>
          <h2 id="servicos-titulo">Escolha e agende</h2>
        </Head>
        <Grid>
          {servicos.map((servico) => {
            const ehMoto = servico.id === 'moto'
            return (
              <Card key={servico.id} data-revelar>
                {/* antes (Neon Noturno): {ehMoto ? <IconeMoto /> : <IconeCarro />} */}
                <Midia>{ehMoto ? <IconeMoto /> : <IconeCarro />}</Midia>
                <h3>{servico.name}</h3>
                <Price>
                  {formatarPreco(servico.price_cents)}
                  <small>por lavagem</small>
                </Price>
                <Detalhes aria-label="Detalhes">
                  <li>≈ {servico.duration_min} min</li>
                  <li>Com hora marcada</li>
                </Detalhes>
                {/* antes (Neon Noturno): <p>Duração média de {servico.duration_min} minutos. Escolha o horário que preferir.</p> */}
                <p>Escolha o dia e o horário que preferir.</p>
                <Button variant="ghost" onClick={() => onAgendar(servico.id)}>
                  Agendar {ehMoto ? 'moto' : 'carro'}
                </Button>
              </Card>
            )
          })}
        </Grid>
      </Container>
    </Section>
  )
}

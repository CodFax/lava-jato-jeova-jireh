import Button from '../../Button'
import Container from '../../Container'
import Eyebrow from '../../Eyebrow'
import { formatarPreco } from '../../../utils/formatters'
import { IconeCarro, IconeMoto } from './icons'
import { Section, Head, Grid, Card, Price } from './styles'

export default function ServicosSection({ servicos, onAgendar }) {
  return (
    <Section id="servicos" aria-labelledby="servicos-titulo">
      <Container>
        <Head>
          <Eyebrow>Serviços</Eyebrow>
          <h2 id="servicos-titulo">Escolha e agende</h2>
        </Head>
        <Grid>
          {servicos.map((servico) => {
            const ehMoto = servico.id === 'moto'
            return (
              <Card key={servico.id}>
                {ehMoto ? <IconeMoto /> : <IconeCarro />}
                <h3>{servico.name}</h3>
                <Price>
                  {formatarPreco(servico.price_cents)}
                  <small>por lavagem</small>
                </Price>
                <p>Duração média de {servico.duration_min} minutos. Escolha o horário que preferir.</p>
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

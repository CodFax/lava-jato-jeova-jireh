import Button from '../../Button'
import { NEGOCIO } from '../../../constants/negocio'
import { Bar, Row, Brand, Nav } from './styles'

export default function Header() {
  return (
    <Bar>
      <Row>
        <Brand href="#inicio" aria-label={`${NEGOCIO.nome} - início`}>
          <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">
            <path d="M16 3c4.5 5.5 8 9.5 8 13.5a8 8 0 0 1-16 0C8 12.5 11.5 8.5 16 3z" fill="#39ff88" />
          </svg>
          <span>
            Jeová <b>Jireh</b>
          </span>
        </Brand>
        <Nav aria-label="Principal">
          <a className="link" href="#servicos">Serviços</a>
          <a className="link" href="#onde">Onde estamos</a>
          <Button className="cta" href="#agendar">Agendar</Button>
        </Nav>
      </Row>
    </Bar>
  )
}

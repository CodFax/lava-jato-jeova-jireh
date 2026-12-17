import { Link } from 'react-router'
import { NEGOCIO } from '../../../constants/negocio'
import { Footer, Grid } from './styles'

// Identificação exigida (CDC/LGPD): nome, CNPJ/CPF, endereço, e-mail e contato.
export default function Rodape() {
  return (
    <Footer>
      <Grid>
        <div>
          <b>{NEGOCIO.nome}</b>
          <br />
          CNPJ/CPF: {NEGOCIO.documento || '(a informar)'}
          <br />
          {NEGOCIO.endereco}, {NEGOCIO.cidade}
        </div>
        <div>
          <a href={`mailto:${NEGOCIO.email}`}>{NEGOCIO.email}</a>
          <br />
          WhatsApp {NEGOCIO.whatsappExibicao}
        </div>
        <nav aria-label="Documentos">
          <Link to="/privacidade">Política de Privacidade</Link>
          <br />
          <Link to="/termos">Termos de Uso</Link>
        </nav>
      </Grid>
    </Footer>
  )
}

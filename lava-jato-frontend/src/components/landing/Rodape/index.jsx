import { Link } from 'react-router'
import { NEGOCIO } from '../../../constants/negocio'
// antes (Neon Noturno): import { Footer, Grid } from './styles'
import { Footer, Marca, Grid } from './styles'

// Identificação exigida (CDC/LGPD): nome, CNPJ/CPF, endereço, e-mail e contato.
export default function Rodape() {
  return (
    <Footer>
      <Marca aria-hidden="true">
        Jeová <b>Jireh</b>
      </Marca>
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
          {/* antes (Neon Noturno): links sem viewTransition (troca de página sem transição) */}
          <Link to="/privacidade" viewTransition>Política de Privacidade</Link>
          <br />
          <Link to="/termos" viewTransition>Termos de Uso</Link>
        </nav>
      </Grid>
    </Footer>
  )
}

import Button from '../../Button'
import { NEGOCIO, CANCELAMENTO, FORMAS_DE_PAGAMENTO } from '../../../constants/negocio'
import { formatarDiaLongo, formatarPreco } from '../../../utils/formatters'
import { linkWhatsApp } from '../../../utils/whatsapp'
import { linkArquivoAgenda, linkGoogleAgenda } from '../../../utils/agenda'
import { Panel, Done, CheckAnimado, Summary, Actions, OutraAgenda } from './styles'

// Tela exibida depois que o horário foi reservado.
export default function Confirmacao({ agendamento, onNovo }) {
  const { service, date, time, name } = agendamento
  const mensagem = `Olá! Agendei pelo site: ${service.name}, ${formatarDiaLongo(date)} às ${time}. Meu nome é ${name}.`

  return (
    <Panel>
      <Done role="status">
        <CheckAnimado viewBox="0 0 72 72" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle pathLength="1" cx="36" cy="36" r="32" />
          <path pathLength="1" d="M22 37l10 10 19-21" />
        </CheckAnimado>
        <h3>Horário reservado!</h3>
        <Summary>
          <dt>Serviço</dt>
          <dd>{service.name} · {formatarPreco(service.price_cents)}</dd>
          <dt>Dia</dt>
          <dd>{formatarDiaLongo(date)}</dd>
          <dt>Horário</dt>
          <dd>{time}</dd>
          <dt>Local</dt>
          <dd>{NEGOCIO.endereco}, {NEGOCIO.cidade}</dd>
        </Summary>
        <p>Para ter a confirmação no seu WhatsApp, toque no botão abaixo e envie a mensagem para o lava jato.</p>
        <p>
          Imprevisto? Avise pelo WhatsApp com pelo menos {CANCELAMENTO.antecedenciaHoras} horas de antecedência para cancelar
          sem custo (depois disso, taxa de {formatarPreco(CANCELAMENTO.taxaCentavos)}). Pagamento no local: {FORMAS_DE_PAGAMENTO}.
        </p>
        <Actions>
          <Button href={linkWhatsApp(mensagem)} external>Confirmar no WhatsApp</Button>
          <Button variant="ghost" href={linkGoogleAgenda(agendamento)} external>
            Adicionar ao Google Agenda
          </Button>
          <Button variant="ghost" onClick={onNovo}>Fazer outro agendamento</Button>
        </Actions>
        <OutraAgenda>
          Usa iPhone ou Outlook?{' '}
          <a href={linkArquivoAgenda(agendamento)} download="agendamento-lava-jato.ics">Salve na agenda do aparelho</a>.
        </OutraAgenda>
      </Done>
    </Panel>
  )
}

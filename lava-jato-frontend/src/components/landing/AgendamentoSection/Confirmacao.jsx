import Button from '../../Button'
import { NEGOCIO } from '../../../constants/negocio'
import { formatarDiaLongo, formatarPreco } from '../../../utils/formatters'
import { linkWhatsApp } from '../../../utils/whatsapp'
import { linkArquivoAgenda } from '../../../utils/arquivoAgenda'
import { Panel, Done, Summary, Actions } from './styles'

// Tela exibida depois que o horário foi reservado.
export default function Confirmacao({ agendamento, onNovo }) {
  const { service, date, time, name } = agendamento
  const mensagem = `Olá! Agendei pelo site: ${service.name}, ${formatarDiaLongo(date)} às ${time}. Meu nome é ${name}.`

  return (
    <Panel>
      <Done role="status">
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
        <Actions>
          <Button href={linkWhatsApp(mensagem)} external>Confirmar no WhatsApp</Button>
          <Button variant="ghost" href={linkArquivoAgenda(agendamento)} download="agendamento-lava-jato.ics">
            Salvar na minha agenda
          </Button>
          <Button variant="ghost" onClick={onNovo}>Fazer outro agendamento</Button>
        </Actions>
      </Done>
    </Panel>
  )
}

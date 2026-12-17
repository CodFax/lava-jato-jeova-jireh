import { useCallback, useEffect, useState } from 'react'
import Button from '../../Button'
import { Card, List, Item, DayHeading, Notice } from '../PainelUi'
import { listarAgendamentos, cancelarAgendamento } from '../../../services/painelService'
import { formatarDiaLongo, formatarPreco } from '../../../utils/formatters'
import { linkWhatsApp } from '../../../utils/whatsapp'

// Lista os próximos agendamentos agrupados por dia.
export default function AbaAgenda() {
  const [agendamentos, setAgendamentos] = useState(null)
  const [erro, setErro] = useState('')

  const carregar = useCallback(() => {
    listarAgendamentos()
      .then((r) => setAgendamentos(r.bookings))
      .catch((e) => setErro(e.message))
  }, [])

  useEffect(() => carregar(), [carregar])

  async function cancelar(agendamento) {
    if (!window.confirm(`Cancelar o agendamento de ${agendamento.name} (${agendamento.time})? O horário volta a ficar livre.`)) return
    try {
      await cancelarAgendamento(agendamento.id)
      carregar()
    } catch (e) {
      setErro(e.message)
    }
  }

  if (erro) return <Notice $error role="alert">{erro}</Notice>
  if (!agendamentos) return <p>Carregando…</p>
  if (!agendamentos.length) return <Card><p>Nenhum agendamento futuro por enquanto.</p></Card>

  const porDia = agendamentos.reduce((grupos, a) => {
    ;(grupos[a.date] ||= []).push(a)
    return grupos
  }, {})

  return (
    <div>
      {Object.entries(porDia).map(([date, doDia]) => (
        <div key={date}>
          <DayHeading>
            {formatarDiaLongo(date)} · {doDia.length} agendamento{doDia.length > 1 ? 's' : ''}
          </DayHeading>
          <List>
            {doDia.map((a) => (
              <Item key={a.id}>
                <span>
                  <span className="when">{a.time}</span> · {a.name}
                  <br />
                  <span className="muted">{a.service_name} · {formatarPreco(a.price_cents)} · {a.phone}</span>
                </span>
                <span className="actions">
                  <Button variant="small" href={linkWhatsApp('', `55${a.phone}`)} external>WhatsApp</Button>
                  <Button variant="danger" onClick={() => cancelar(a)}>Cancelar</Button>
                </span>
              </Item>
            ))}
          </List>
        </div>
      ))}
    </div>
  )
}

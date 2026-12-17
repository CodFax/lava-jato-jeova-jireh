import { useCallback, useEffect, useState } from 'react'
import Button from '../../Button'
import { Card, Row, Label, Input, Notice, List, Item } from '../PainelUi'
import { listarBloqueios, criarBloqueio, removerBloqueio } from '../../../services/painelService'
import { formatarDiaLongo } from '../../../utils/formatters'

const FORM_VAZIO = { from: '', to: '', start_time: '', end_time: '', reason: '' }

// Folgas, feriados e imprevistos: o que for bloqueado some da agenda do site.
export default function AbaBloqueios() {
  const [bloqueios, setBloqueios] = useState(null)
  const [form, setForm] = useState(FORM_VAZIO)
  const [aviso, setAviso] = useState(null)

  const carregar = useCallback(() => {
    listarBloqueios()
      .then((r) => setBloqueios(r.blocks))
      .catch((e) => setAviso({ erro: e.message }))
  }, [])

  useEffect(() => carregar(), [carregar])

  const campo = (chave) => (e) => setForm({ ...form, [chave]: e.target.value })

  async function bloquear(event) {
    event.preventDefault()
    setAviso(null)
    try {
      const r = await criarBloqueio({
        from: form.from,
        to: form.to || form.from,
        start_time: form.start_time || undefined,
        end_time: form.end_time || undefined,
        reason: form.reason,
      })
      setForm(FORM_VAZIO)
      setAviso({
        ok: r.existingBookingsInRange
          ? `Bloqueio criado. Atenção: já existem ${r.existingBookingsInRange} agendamento(s) nesse período. Veja na aba Agenda e cancele se precisar.`
          : 'Bloqueio criado.',
      })
      carregar()
    } catch (e) {
      setAviso({ erro: e.message })
    }
  }

  async function remover(id) {
    try {
      await removerBloqueio(id)
      carregar()
    } catch (e) {
      setAviso({ erro: e.message })
    }
  }

  return (
    <>
      <Card as="form" onSubmit={bloquear}>
        <h2>Bloquear dia ou horário</h2>
        <p className="hint">Use para folgas, feriados ou imprevistos. Deixe os horários em branco para bloquear o dia inteiro.</p>
        <Row>
          <Label>De<Input type="date" value={form.from} onChange={campo('from')} required /></Label>
          <Label>Até (opcional)<Input type="date" value={form.to} min={form.from} onChange={campo('to')} /></Label>
          <Label>Hora inicial<Input type="time" value={form.start_time} onChange={campo('start_time')} /></Label>
          <Label>Hora final<Input type="time" value={form.end_time} onChange={campo('end_time')} /></Label>
          <Label>Motivo<Input value={form.reason} onChange={campo('reason')} maxLength={80} /></Label>
        </Row>
        {aviso?.ok && <Notice role="status">{aviso.ok}</Notice>}
        {aviso?.erro && <Notice $error role="alert">{aviso.erro}</Notice>}
        <div>
          <Button type="submit" disabled={!form.from}>Bloquear</Button>
        </div>
      </Card>

      <Card>
        <h2>Bloqueios ativos</h2>
        {!bloqueios && <p>Carregando…</p>}
        {bloqueios?.length === 0 && <p className="hint">Nenhum bloqueio.</p>}
        {bloqueios?.length > 0 && (
          <List>
            {bloqueios.map((b) => (
              <Item key={b.id}>
                <span>
                  <span className="when">{formatarDiaLongo(b.date)}</span> ·{' '}
                  {b.start_time ? `${b.start_time}–${b.end_time}` : 'dia inteiro'}
                  {b.reason && <span className="muted"> · {b.reason}</span>}
                </span>
                <Button variant="danger" onClick={() => remover(b.id)}>Remover</Button>
              </Item>
            ))}
          </List>
        )}
      </Card>
    </>
  )
}

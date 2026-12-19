import { useEffect, useState } from 'react'
import Button from '../../Button'
import { Card, Row, Label, Input, Check, Notice } from '../PainelUi'
import { obterConfiguracoes, salvarConfiguracoes } from '../../../services/painelService'
import { HourRow } from './styles'

const DIAS_DA_SEMANA = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado']

// Regras da agenda, dias/horários de atendimento e serviços/preços.
export default function AbaHorarios() {
  const [dados, setDados] = useState(null)
  const [aviso, setAviso] = useState(null)

  useEffect(() => {
    obterConfiguracoes()
      .then(setDados)
      .catch((e) => setAviso({ erro: e.message }))
  }, [])

  if (!dados) return aviso ? <Notice $error>{aviso.erro}</Notice> : <p>Carregando…</p>

  const setRegra = (chave, valor) => setDados({ ...dados, settings: { ...dados.settings, [chave]: valor } })
  const setHorario = (i, campos) =>
    setDados({ ...dados, hours: dados.hours.map((h, j) => (j === i ? { ...h, ...campos } : h)) })
  const setServico = (i, campos) =>
    setDados({ ...dados, services: dados.services.map((s, j) => (j === i ? { ...s, ...campos } : s)) })

  async function salvar() {
    setAviso(null)
    try {
      await salvarConfiguracoes({
        settings: Object.fromEntries(Object.entries(dados.settings).map(([k, v]) => [k, Number(v)])),
        hours: dados.hours,
        services: dados.services,
      })
      setAviso({ ok: 'Salvo! O site já usa os novos valores.' })
    } catch (e) {
      setAviso({ erro: e.message })
    }
  }

  const { settings } = dados
  return (
    <>
      <Card>
        <h2>Regras da agenda</h2>
        <Row>
          <Label>Duração de cada horário (min)
            <Input type="number" min="15" max="240" step="5" value={settings.slot_minutes} onChange={(e) => setRegra('slot_minutes', e.target.value)} />
          </Label>
          <Label>Veículos ao mesmo tempo
            <Input type="number" min="1" max="20" value={settings.capacity} onChange={(e) => setRegra('capacity', e.target.value)} />
          </Label>
          <Label>Máximo de veículos por dia
            <Input type="number" min="1" max="200" value={settings.max_per_day} onChange={(e) => setRegra('max_per_day', e.target.value)} />
          </Label>
          <Label>Agendar até (dias à frente)
            <Input type="number" min="1" max="90" value={settings.max_days} onChange={(e) => setRegra('max_days', e.target.value)} />
          </Label>
          <Label>Antecedência mínima (min)
            <Input type="number" min="0" max="1440" step="15" value={settings.min_lead_minutes} onChange={(e) => setRegra('min_lead_minutes', e.target.value)} />
          </Label>
        </Row>
      </Card>

      <Card>
        <h2>Dias e horários de atendimento</h2>
        {dados.hours.map((h, i) => (
          <HourRow key={h.weekday} $ativo={Boolean(h.enabled)}>
            <Check>
              <input type="checkbox" checked={Boolean(h.enabled)} onChange={(e) => setHorario(i, { enabled: e.target.checked ? 1 : 0 })} />
              {DIAS_DA_SEMANA[h.weekday]}
            </Check>
            <div className="times">
              <Label>Abre<Input type="time" value={h.open_time} onChange={(e) => setHorario(i, { open_time: e.target.value })} /></Label>
              <Label>Fecha<Input type="time" value={h.close_time} onChange={(e) => setHorario(i, { close_time: e.target.value })} /></Label>
              <Label>Pausa de<Input type="time" value={h.break_start || ''} onChange={(e) => setHorario(i, { break_start: e.target.value })} /></Label>
              <Label>Pausa até<Input type="time" value={h.break_end || ''} onChange={(e) => setHorario(i, { break_end: e.target.value })} /></Label>
            </div>
          </HourRow>
        ))}
      </Card>

      <Card>
        <h2>Serviços e preços</h2>
        {dados.services.map((s, i) => (
          <Row key={s.id}>
            <Label>Nome<Input value={s.name} maxLength={60} onChange={(e) => setServico(i, { name: e.target.value })} /></Label>
            <Label>Preço (R$)
              <Input type="number" min="0" step="0.5" value={s.price_cents / 100}
                onChange={(e) => setServico(i, { price_cents: Math.round(Number(e.target.value) * 100) })} />
            </Label>
            <Label>Duração (min)
              <Input type="number" min="5" value={s.duration_min} onChange={(e) => setServico(i, { duration_min: Number(e.target.value) })} />
            </Label>
            <Check>
              <input type="checkbox" checked={Boolean(s.active)} onChange={(e) => setServico(i, { active: e.target.checked ? 1 : 0 })} />
              Aparece no site
            </Check>
          </Row>
        ))}
      </Card>

      {aviso?.ok && <Notice role="status">{aviso.ok}</Notice>}
      {aviso?.erro && <Notice $error role="alert">{aviso.erro}</Notice>}
      <Button onClick={salvar}>Salvar alterações</Button>
    </>
  )
}

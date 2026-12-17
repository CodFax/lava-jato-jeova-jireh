import { useState } from 'react'
import Button from '../../Button'
import { Card, Row, Label, Input, Notice, List, Item } from '../PainelUi'
import { consultarTitular, apagarTitular } from '../../../services/painelService'
import { apenasDigitos, formatarDataBR, mascararTelefone } from '../../../utils/formatters'

// Pedidos do titular (LGPD art. 18): consultar, baixar e apagar os dados de um cliente.
export default function AbaDadosCliente() {
  const [telefone, setTelefone] = useState('')
  const [registros, setRegistros] = useState(null)
  const [aviso, setAviso] = useState(null)
  const digitos = apenasDigitos(telefone)

  async function buscar(event) {
    event.preventDefault()
    setAviso(null)
    setRegistros(null)
    try {
      setRegistros((await consultarTitular(digitos)).bookings)
    } catch (e) {
      setAviso({ erro: e.message })
    }
  }

  function baixar() {
    const conteudo = { titular: digitos, exportado_em: new Date().toISOString(), agendamentos: registros }
    const blob = new Blob([JSON.stringify(conteudo, null, 2)], { type: 'application/json' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `dados-${digitos}.json`
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 1000)
  }

  async function apagar() {
    const confirmou = window.confirm(
      `Apagar DEFINITIVAMENTE todos os dados do WhatsApp ${telefone}? Isso cancela os agendamentos futuros e não pode ser desfeito.`,
    )
    if (!confirmou) return
    try {
      const r = await apagarTitular(digitos)
      setRegistros([])
      setAviso({ ok: `${r.deleted} registro(s) apagado(s).` })
    } catch (e) {
      setAviso({ erro: e.message })
    }
  }

  return (
    <Card as="form" onSubmit={buscar}>
      <h2>Dados de cliente (LGPD)</h2>
      <p className="hint">Quando um cliente pedir para ver, baixar ou apagar os dados dele, busque pelo WhatsApp.</p>
      <Row>
        <Label>WhatsApp do cliente
          <Input value={telefone} onChange={(e) => setTelefone(mascararTelefone(e.target.value))} inputMode="tel" placeholder="(32) 99999-9999" />
        </Label>
        <div>
          <Button type="submit" disabled={digitos.length < 10}>Buscar</Button>
        </div>
      </Row>

      {aviso?.ok && <Notice role="status">{aviso.ok}</Notice>}
      {aviso?.erro && <Notice $error role="alert">{aviso.erro}</Notice>}

      {registros?.length === 0 && <p className="hint">Nenhum dado encontrado para esse número.</p>}
      {registros?.length > 0 && (
        <>
          <List>
            {registros.map((r) => (
              <Item key={r.id}>
                <span>
                  <span className="when">{formatarDataBR(r.date)} {r.time}</span> · {r.name}
                  <br />
                  <span className="muted">
                    {r.service_name} · {r.status === 'confirmed' ? 'confirmado' : 'cancelado'} · aceite{' '}
                    {r.consent_at ? new Date(r.consent_at).toLocaleString('pt-BR') : '—'} (v{r.consent_version || '—'})
                  </span>
                </span>
              </Item>
            ))}
          </List>
          <div className="actions" style={{ display: 'flex', gap: '.6rem', flexWrap: 'wrap' }}>
            <Button variant="small" onClick={baixar}>Baixar dados (JSON)</Button>
            <Button variant="danger" onClick={apagar}>Apagar todos os dados</Button>
          </div>
        </>
      )}
    </Card>
  )
}

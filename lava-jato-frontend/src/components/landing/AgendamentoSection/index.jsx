import { useMemo, useRef, useState } from 'react'
import Button from '../../Button'
import Container from '../../Container'
import Eyebrow from '../../Eyebrow'
import { useDisponibilidade } from '../../../hooks/useDisponibilidade'
import { useRevelarAoRolar } from '../../../hooks/useRevelarAoRolar'
import { criarAgendamento } from '../../../services/agendamentoService'
import { POLICY_VERSION, FORMAS_DE_PAGAMENTO, CANCELAMENTO } from '../../../constants/negocio'
import { formatarDiaCurto, formatarDiaLongo, formatarPreco, mascararTelefone, apenasDigitos } from '../../../utils/formatters'
import { linkWhatsApp } from '../../../utils/whatsapp'
import Confirmacao from './Confirmacao'
import Progresso from './Progresso'
import {
  Section, Head, Panel, Step, Choices, ServiceOption, DayStrip, DayOption, DicaDeslizar, TimeGrid, TimeOption,
  Fields, Field, Honeypot, Consent, Message, Actions,
} from './styles'

const FORM_VAZIO = { date: null, time: null, name: '', phone: '', consent: false, website: '' }

/**
 * Fluxo: 1. serviço → 2. dia → 3. horário → 4. dados + aceite LGPD → confirmação.
 * O servidor é quem garante a vaga; se outra pessoa reservar antes (409), a lista recarrega.
 */
export default function AgendamentoSection({ servicos, servicoId, onSelecionarServico }) {
  const ref = useRef(null)
  useRevelarAoRolar(ref)
  const { dias, carregado, erro: erroAoCarregar, recarregar } = useDisponibilidade()
  const [form, setForm] = useState(FORM_VAZIO)
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState('')
  const [confirmado, setConfirmado] = useState(null)

  const atualizar = (campos) => setForm((atual) => ({ ...atual, ...campos }))
  const diaEscolhido = dias.find((d) => d.date === form.date)
  const servico = servicos.find((s) => s.id === servicoId)
  const diasComVaga = useMemo(() => dias.filter((d) => d.slots.some((s) => s.free)).length, [dias])

  // Se outra pessoa reservar o horário escolhido enquanto o cliente preenche,
  // a atualização da agenda (a cada 30 s) faz a seleção sumir sozinha.
  const horario = diaEscolhido?.slots.some((s) => s.time === form.time && s.free) ? form.time : null

  const prontoParaEnviar =
    servicoId && form.date && horario && form.consent && form.name.trim().length > 1 && apenasDigitos(form.phone).length >= 10

  async function enviar(event) {
    event.preventDefault()
    setErro('')
    setEnviando(true)
    try {
      const { booking } = await criarAgendamento({
        serviceId: servicoId,
        date: form.date,
        time: horario,
        name: form.name,
        phone: form.phone,
        website: form.website,
        consent: form.consent,
        consentVersion: POLICY_VERSION,
      })
      setConfirmado(booking)
    } catch (e) {
      setErro(e.message)
      if (e.status === 409) {
        atualizar({ time: null })
        recarregar()
      }
    } finally {
      setEnviando(false)
    }
  }

  function novoAgendamento() {
    setConfirmado(null)
    setForm(FORM_VAZIO)
    setErro('')
    recarregar()
  }

  return (
    <Section ref={ref} id="agendar" aria-labelledby="agendar-titulo">
      <Container>
        <Head data-revelar>
          <Eyebrow>Agendamento</Eyebrow>
          <h2 id="agendar-titulo">Reserve seu horário</h2>
          <p>Veja o que está livre e confirme na hora. O horário reservado fica bloqueado para os outros clientes.</p>
        </Head>

        {confirmado ? (
          <Confirmacao agendamento={confirmado} onNovo={novoAgendamento} />
        ) : (
          <Panel as="form" onSubmit={enviar} noValidate>
            <Progresso concluidas={[Boolean(servicoId), Boolean(form.date), Boolean(horario), Boolean(prontoParaEnviar)]} />

            <Step>
              <legend><span>1</span>Serviço</legend>
              <Choices>
                {servicos.map((s) => (
                  <ServiceOption key={s.id} type="button" aria-pressed={servicoId === s.id} onClick={() => onSelecionarServico(s.id)}>
                    {s.name} · {formatarPreco(s.price_cents)}
                  </ServiceOption>
                ))}
              </Choices>
            </Step>

            <Step>
              <legend><span>2</span>Dia</legend>
              {erroAoCarregar && (
                <Message $error role="alert">
                  Não conseguimos carregar os horários agora. Tente de novo em instantes ou{' '}
                  <a href={linkWhatsApp('Olá! Quero agendar uma lavagem.')} target="_blank" rel="noopener noreferrer">chame no WhatsApp</a>.
                </Message>
              )}
              {!carregado && !erroAoCarregar && <Message>Carregando horários…</Message>}
              {carregado && diasComVaga === 0 && <Message>Sem horários livres nos próximos dias. Fale com a gente pelo WhatsApp.</Message>}
              <DayStrip role="group" aria-label="Escolha o dia">
                {dias.map((dia) => {
                  const temVaga = dia.slots.some((s) => s.free)
                  return (
                    <DayOption key={dia.date} type="button" disabled={!temVaga} aria-pressed={form.date === dia.date}
                      onClick={() => atualizar({ date: dia.date, time: null })}>
                      {formatarDiaCurto(dia.date)}
                      <small>{dia.closed ? 'fechado' : temVaga ? 'disponível' : 'lotado'}</small>
                    </DayOption>
                  )
                })}
              </DayStrip>
              {dias.length > 0 && <DicaDeslizar aria-hidden="true">Deslize para ver mais dias →</DicaDeslizar>}
              <Message>
                Domingo é só para emergência:{' '}
                <a href={linkWhatsApp('Olá! Preciso de uma lavagem de emergência no domingo.')} target="_blank" rel="noopener noreferrer">
                  combine pelo WhatsApp
                </a>{' '}
                e conte o motivo.
              </Message>
            </Step>

            {diaEscolhido && (
              <Step>
                <legend><span>3</span>Horário</legend>
                <TimeGrid role="group" aria-label="Escolha o horário">
                  {diaEscolhido.slots.map((slot) => (
                    <TimeOption key={slot.time} type="button" disabled={!slot.free} aria-pressed={horario === slot.time}
                      onClick={() => atualizar({ time: slot.time })}>
                      {slot.time}
                      {!slot.free && <small>indisponível</small>}
                    </TimeOption>
                  ))}
                </TimeGrid>
              </Step>
            )}

            {horario && (
              <Step>
                <legend><span>4</span>Seus dados</legend>
                <Fields>
                  <Field>
                    Nome
                    <input value={form.name} onChange={(e) => atualizar({ name: e.target.value })} autoComplete="name" maxLength={60} required />
                  </Field>
                  <Field>
                    WhatsApp (com DDD)
                    <input value={form.phone} onChange={(e) => atualizar({ phone: mascararTelefone(e.target.value) })}
                      inputMode="tel" autoComplete="tel" placeholder="(32) 99999-9999" required />
                  </Field>
                  <Honeypot value={form.website} onChange={(e) => atualizar({ website: e.target.value })} tabIndex={-1} autoComplete="off" aria-hidden="true" />
                </Fields>

                {servico && (
                  <Message>
                    {servico.name} · <b>{formatarDiaLongo(form.date)}</b> às <b>{horario}</b> · {formatarPreco(servico.price_cents)}
                  </Message>
                )}
                {/* CDC: a taxa de cancelamento precisa estar clara antes de confirmar. */}
                <Message>
                  Pagamento no local: {FORMAS_DE_PAGAMENTO}. Para cancelar sem custo, avise pelo WhatsApp com pelo menos{' '}
                  {CANCELAMENTO.antecedenciaHoras} horas de antecedência; depois disso, é cobrada uma taxa de{' '}
                  <b>{formatarPreco(CANCELAMENTO.taxaCentavos)}</b>.
                </Message>

                {/* LGPD: caixa começa DESMARCADA; o servidor grava data/hora e versão do aceite. */}
                <Consent>
                  <input type="checkbox" checked={form.consent} onChange={(e) => atualizar({ consent: e.target.checked })} required />
                  <span>
                    Li e aceito a <a href="/privacidade" target="_blank" rel="noopener">Política de Privacidade</a> e os{' '}
                    <a href="/termos" target="_blank" rel="noopener">Termos de Uso</a>. Meu nome e WhatsApp serão usados só para este agendamento.
                  </span>
                </Consent>

                {erro && <Message $error role="alert">{erro}</Message>}
                <Actions>
                  <Button type="submit" disabled={!prontoParaEnviar || enviando}>
                    {enviando ? 'Reservando…' : 'Confirmar agendamento'}
                  </Button>
                </Actions>
              </Step>
            )}
          </Panel>
        )}
      </Container>
    </Section>
  )
}

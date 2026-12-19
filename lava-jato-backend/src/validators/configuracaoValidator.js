import { AppError } from '../utils/AppError.js'
import { isTime, toMinutes } from '../utils/time.js'

function inteiro(value, min, max) {
  const n = Number(value)
  return Number.isInteger(n) && n >= min && n <= max ? n : null
}

// Valida o corpo de PUT /api/painel/configuracoes.
export function validarConfiguracoes(body) {
  if (!body || typeof body !== 'object') throw new AppError(400, 'Requisição inválida.')
  const { settings, hours, services } = body

  const regras = {
    slot_minutes: inteiro(settings?.slot_minutes, 15, 240),
    capacity: inteiro(settings?.capacity, 1, 20),
    max_days: inteiro(settings?.max_days, 1, 90),
    min_lead_minutes: inteiro(settings?.min_lead_minutes, 0, 1440),
    max_per_day: inteiro(settings?.max_per_day, 1, 200),
  }
  if (Object.values(regras).includes(null)) throw new AppError(400, 'Configurações gerais inválidas.')

  if (!Array.isArray(hours) || hours.length !== 7 || new Set(hours.map((h) => Number(h?.weekday))).size !== 7)
    throw new AppError(400, 'Horários inválidos.')
  const horarios = hours.map((h) => {
    const weekday = inteiro(h.weekday, 0, 6)
    if (weekday === null) throw new AppError(400, 'Horários inválidos.')
    if (!isTime(h.open_time) || !isTime(h.close_time) || toMinutes(h.open_time) >= toMinutes(h.close_time))
      throw new AppError(400, 'O horário de abertura deve ser antes do fechamento.')
    const temPausa = h.break_start || h.break_end
    if (temPausa && (!isTime(h.break_start) || !isTime(h.break_end) || toMinutes(h.break_start) >= toMinutes(h.break_end)))
      throw new AppError(400, 'Intervalo de pausa inválido.')
    if (temPausa && (toMinutes(h.break_start) < toMinutes(h.open_time) || toMinutes(h.break_end) > toMinutes(h.close_time)))
      throw new AppError(400, 'A pausa precisa ficar dentro do horário de funcionamento.')
    return {
      weekday,
      enabled: Boolean(h.enabled),
      open_time: h.open_time,
      close_time: h.close_time,
      break_start: temPausa ? h.break_start : null,
      break_end: temPausa ? h.break_end : null,
    }
  })

  if (!Array.isArray(services) || services.length === 0) throw new AppError(400, 'Serviços inválidos.')
  const servicos = services.map((s) => {
    const name = String(s.name || '').trim().slice(0, 60)
    const price = inteiro(s.price_cents, 0, 10_000_000)
    const duration = inteiro(s.duration_min, 5, 600)
    if (!name || price === null || duration === null || !s.id) throw new AppError(400, 'Serviço com dados inválidos.')
    return { id: String(s.id), name, price_cents: price, duration_min: duration, active: Boolean(s.active) }
  })

  return { regras, horarios, servicos }
}

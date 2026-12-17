import { AppError } from '../utils/AppError.js'
import { isDate, isTime, toMinutes } from '../utils/time.js'

const MAX_DIAS_POR_BLOQUEIO = 120

// Valida o corpo de POST /api/painel/bloqueios.
export function validarNovoBloqueio(body) {
  if (!body || !isDate(body.from)) throw new AppError(400, 'Data inicial inválida.')
  const to = body.to || body.from
  if (!isDate(to) || to < body.from) throw new AppError(400, 'Data final inválida.')

  const parcial = Boolean(body.start_time || body.end_time)
  if (parcial && (!isTime(body.start_time) || !isTime(body.end_time) || toMinutes(body.start_time) >= toMinutes(body.end_time)))
    throw new AppError(400, 'Horário do bloqueio inválido.')

  return {
    from: body.from,
    to,
    startTime: parcial ? body.start_time : null,
    endTime: parcial ? body.end_time : null,
    reason: String(body.reason || '').trim().slice(0, 80) || null,
    maxDias: MAX_DIAS_POR_BLOQUEIO,
  }
}

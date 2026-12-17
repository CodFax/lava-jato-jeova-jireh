import { AppError } from '../utils/AppError.js'
import { isDate, isTime } from '../utils/time.js'
import { POLICY_VERSION } from '../constants/politica.js'

export function normalizarTelefone(value) {
  return String(value || '').replace(/\D/g, '')
}

export function validarTelefone(value) {
  const phone = normalizarTelefone(value)
  if (!/^\d{10,11}$/.test(phone)) throw new AppError(400, 'Informe um WhatsApp válido com DDD.')
  return phone
}

export function validarNome(value) {
  const name = String(value || '').trim().replace(/\s+/g, ' ')
  if (name.length < 2 || name.length > 60) throw new AppError(400, 'Informe um nome entre 2 e 60 letras.')
  return name
}

// Valida e normaliza o corpo de POST /api/agendamentos.
export function validarNovoAgendamento(body) {
  if (!body || typeof body !== 'object') throw new AppError(400, 'Requisição inválida.')

  const name = validarNome(body.name)
  const phone = validarTelefone(body.phone)

  if (!isDate(body.date) || !isTime(body.time)) throw new AppError(400, 'Data ou horário inválido.')

  if (body.consent !== true || body.consentVersion !== POLICY_VERSION)
    throw new AppError(400, 'Para agendar, aceite a Política de Privacidade e os Termos de Uso.')

  return {
    serviceId: String(body.serviceId || ''),
    date: body.date,
    time: body.time,
    name,
    phone,
    isBot: Boolean(body.website), // campo-isca: humanos não preenchem
  }
}

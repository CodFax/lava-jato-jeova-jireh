import { addDays, weekdayOf, toMinutes, fromMinutes, nowBRT } from '../utils/time.js'
import * as configuracaoRepository from '../repositories/configuracaoRepository.js'
import * as bloqueioRepository from '../repositories/bloqueioRepository.js'
import * as agendamentoRepository from '../repositories/agendamentoRepository.js'

/**
 * Função pura (sem banco): monta a grade de horários de cada dia.
 * @param {object} p
 * @param {string} p.from        primeiro dia (YYYY-MM-DD)
 * @param {number} p.days        quantidade de dias
 * @param {object[]} p.hours     linhas da tabela hours
 * @param {object[]} p.blocks    linhas da tabela blocks
 * @param {object} p.counts      { 'YYYY-MM-DD|HH:MM': agendamentosConfirmados }
 * @param {object} p.settings    { slot_minutes, capacity, min_lead_minutes, max_per_day }
 * @param {object} p.now         { date, minutes } em horário de Brasília
 */
export function montarDias({ from, days, hours, blocks, counts, settings, now }) {
  const horarioPorDia = Object.fromEntries(hours.map((h) => [h.weekday, h]))
  const slot = settings.slot_minutes
  const dias = []

  for (let i = 0; i < days; i++) {
    const date = addDays(from, i)
    const horario = horarioPorDia[weekdayOf(date)]
    const bloqueiosDoDia = blocks.filter((b) => b.date === date)
    const diaInteiroBloqueado = bloqueiosDoDia.some((b) => !b.start_time && !b.end_time)
    const agendadosNoDia = Object.entries(counts).reduce((n, [chave, qtd]) => (chave.startsWith(`${date}|`) ? n + qtd : n), 0)
    const diaLotado = agendadosNoDia >= settings.max_per_day // sem max_per_day: sem limite diário
    const slots = []

    if (horario?.enabled && !diaInteiroBloqueado && date >= now.date) {
      const abre = toMinutes(horario.open_time)
      const fecha = toMinutes(horario.close_time)
      const pausaInicio = horario.break_start ? toMinutes(horario.break_start) : null
      const pausaFim = horario.break_end ? toMinutes(horario.break_end) : null

      for (let t = abre; t + slot <= fecha; t += slot) {
        // Horário que bate na pausa: a grade recomeça no fim da pausa (ex.: 10:15).
        if (pausaInicio !== null && t < pausaFim && t + slot > pausaInicio) {
          t = pausaFim - slot
          continue
        }

        const time = fromMinutes(t)
        const bloqueado = bloqueiosDoDia.some(
          (b) => b.start_time && b.end_time && t < toMinutes(b.end_time) && t + slot > toMinutes(b.start_time),
        )
        const jaPassou = date === now.date && t < now.minutes + settings.min_lead_minutes
        const ocupados = counts[`${date}|${time}`] || 0
        slots.push({ time, free: !diaLotado && !bloqueado && !jaPassou && ocupados < settings.capacity })
      }
    }
    dias.push({ date, closed: slots.length === 0, slots })
  }
  return dias
}

export async function calcularDisponibilidade(db, from, days, now = nowBRT()) {
  const settings = await configuracaoRepository.getRegras(db)
  const to = addDays(from, days - 1)
  const [hours, blocks, counts] = await Promise.all([
    configuracaoRepository.getHorarios(db),
    bloqueioRepository.listarNoPeriodo(db, from, to),
    agendamentoRepository.contarPorHorario(db, from, to),
  ])
  return { settings, days: montarDias({ from, days, hours, blocks, counts, settings, now }) }
}

// Disponibilidade pública: de hoje até o limite configurado (max_days).
export async function consultarProximosDias(db) {
  const now = nowBRT()
  const { max_days: maxDays } = await configuracaoRepository.getRegras(db)
  const { settings, days } = await calcularDisponibilidade(db, now.date, maxDays, now)
  return { today: now.date, slotMinutes: settings.slot_minutes, days }
}

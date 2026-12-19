import test from 'node:test'
import assert from 'node:assert/strict'
import { montarDias } from '../src/services/disponibilidadeService.js'
import { nowBRT } from '../src/utils/time.js'

const hours = [0, 1, 2, 3, 4, 5, 6].map((weekday) => ({
  weekday,
  enabled: weekday !== 0 ? 1 : 0,
  open_time: '08:00',
  close_time: '12:00',
  break_start: null,
  break_end: null,
}))
const settings = { slot_minutes: 60, capacity: 2, min_lead_minutes: 60 }
// 2026-12-16 é uma quarta-feira
const base = { from: '2026-12-16', days: 1, hours, blocks: [], counts: {}, settings }
const madrugada = { date: '2026-12-16', minutes: 6 * 60 }

test('gera horários dentro do expediente', () => {
  const [dia] = montarDias({ ...base, now: madrugada })
  assert.deepEqual(dia.slots.map((s) => s.time), ['08:00', '09:00', '10:00', '11:00'])
  assert.ok(dia.slots.every((s) => s.free))
})

test('domingo fechado', () => {
  const [dia] = montarDias({ ...base, from: '2026-12-20', now: madrugada })
  assert.equal(dia.closed, true)
})

test('horário lotado fica bloqueado quando atinge a capacidade', () => {
  const counts = { '2026-12-16|09:00': 2, '2026-12-16|10:00': 1 }
  const [dia] = montarDias({ ...base, counts, now: madrugada })
  assert.equal(dia.slots.find((s) => s.time === '09:00').free, false)
  assert.equal(dia.slots.find((s) => s.time === '10:00').free, true)
})

test('antecedência mínima esconde horários que já passaram', () => {
  const [dia] = montarDias({ ...base, now: { date: '2026-12-16', minutes: 9 * 60 } })
  // 09:00 já começou; 10:00 começa em exatamente 60 min, então ainda vale
  assert.deepEqual(dia.slots.filter((s) => s.free).map((s) => s.time), ['10:00', '11:00'])
})

test('bloqueio de dia inteiro fecha o dia', () => {
  const blocks = [{ date: '2026-12-16', start_time: null, end_time: null }]
  const [dia] = montarDias({ ...base, blocks, now: madrugada })
  assert.equal(dia.closed, true)
})

test('bloqueio parcial bloqueia só os horários que se sobrepõem', () => {
  const blocks = [{ date: '2026-12-16', start_time: '09:30', end_time: '10:30' }]
  const [dia] = montarDias({ ...base, blocks, now: madrugada })
  assert.deepEqual(dia.slots.filter((s) => !s.free).map((s) => s.time), ['09:00', '10:00'])
})

test('intervalo de almoço remove os horários', () => {
  const comAlmoco = hours.map((h) => ({ ...h, close_time: '17:00', break_start: '12:00', break_end: '13:00' }))
  const [dia] = montarDias({ ...base, hours: comAlmoco, now: madrugada })
  assert.ok(!dia.slots.some((s) => s.time === '12:00'))
  assert.ok(dia.slots.some((s) => s.time === '13:00'))
})

test('depois de uma pausa curta a grade recomeça no fim da pausa', () => {
  const comPausa = hours.map((h) => ({ ...h, open_time: '05:00', close_time: '17:00', break_start: '10:00', break_end: '10:15' }))
  const [dia] = montarDias({ ...base, hours: comPausa, now: { date: '2026-12-16', minutes: 0 } })
  assert.deepEqual(dia.slots.map((s) => s.time), [
    '05:00', '06:00', '07:00', '08:00', '09:00', '10:15', '11:15', '12:15', '13:15', '14:15', '15:15',
  ])
})

test('dia com o máximo de veículos fica lotado', () => {
  const counts = { '2026-12-16|08:00': 1, '2026-12-16|09:00': 1 }
  const [cheio] = montarDias({ ...base, counts, settings: { ...settings, max_per_day: 2 }, now: madrugada })
  assert.ok(cheio.slots.every((s) => !s.free))
  const [livre] = montarDias({ ...base, counts, settings: { ...settings, max_per_day: 3 }, now: madrugada })
  assert.ok(livre.slots.some((s) => s.free))
})

test('dias passados não têm horários', () => {
  const [dia] = montarDias({ ...base, now: { date: '2026-12-17', minutes: 0 } })
  assert.equal(dia.closed, true)
})

test('nowBRT converte UTC para Brasília (-3h)', () => {
  const agora = nowBRT(Date.UTC(2026, 11, 17, 1, 30)) // 01:30 UTC = 22:30 do dia 16 em BRT
  assert.deepEqual(agora, { date: '2026-12-16', minutes: 22 * 60 + 30 })
})

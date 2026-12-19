import test from 'node:test'
import assert from 'node:assert/strict'
import { createApp } from '../src/app.js'
import { criarD1 } from './d1Falso.js'
import { addDays, nowBRT, weekdayOf } from '../src/utils/time.js'
import { POLICY_VERSION } from '../src/constants/politica.js'

// Fluxo público de agendamento com o banco em memória e as migrations reais
// (1 veículo por horário, no máximo 4 por dia). Sem Agenda e sem e-mail configurados.
const app = createApp()

function proximaSegunda() {
  let d = addDays(nowBRT().date, 2)
  while (weekdayOf(d) !== 1) d = addDays(d, 1)
  return d
}

const agendar = (env, { date, time, n }) =>
  app.request(
    'https://site.test/api/agendamentos',
    {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'cf-connecting-ip': `203.0.113.${n}` },
      body: JSON.stringify({
        serviceId: 'carro', date, time, name: 'Cliente Ficticio', phone: `3299999000${n}`,
        consent: true, consentVersion: POLICY_VERSION,
      }),
    },
    env,
  )

const confirmadosNoDia = (env, date) =>
  env.DB.sqlite.prepare("SELECT COUNT(*) AS n FROM bookings WHERE date = ? AND status = 'confirmed'").get(date).n

test('domingo não tem horários para agendar', async () => {
  const env = { DB: criarD1(), SESSION_SECRET: 'segredo-de-teste-com-tamanho-suficiente' }
  const res = await app.request('https://site.test/api/disponibilidade', {}, env)
  const { days } = await res.json()
  const domingos = days.filter((d) => weekdayOf(d.date) === 0)
  assert.ok(domingos.length > 0)
  assert.ok(domingos.every((d) => d.closed && d.slots.length === 0))
})

test('quinto veículo do dia é recusado', async () => {
  const env = { DB: criarD1(), SESSION_SECRET: 'segredo-de-teste-com-tamanho-suficiente' }
  const date = proximaSegunda()
  for (const [n, time] of ['05:00', '06:00', '07:00', '08:00'].entries()) {
    assert.equal((await agendar(env, { date, time, n })).status, 200)
  }
  assert.equal((await agendar(env, { date, time: '09:00', n: 5 })).status, 409)
  assert.equal(confirmadosNoDia(env, date), 4)
})

test('pedidos simultâneos não passam do limite do dia', async () => {
  const env = { DB: criarD1(), SESSION_SECRET: 'segredo-de-teste-com-tamanho-suficiente' }
  const date = proximaSegunda()
  const horarios = ['05:00', '06:00', '07:00', '08:00', '09:00', '10:15']
  const respostas = await Promise.all(horarios.map((time, n) => agendar(env, { date, time, n })))
  assert.equal(respostas.filter((r) => r.status === 200).length, 4)
  assert.equal(confirmadosNoDia(env, date), 4)
})

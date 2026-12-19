import test from 'node:test'
import assert from 'node:assert/strict'
import { criarD1 } from './d1Falso.js'
import { estaBloqueado, registrarFalha } from '../src/services/limiteTentativasService.js'
import { verificarLimiteDeAgendamento } from '../src/services/limiteAgendamentoService.js'
import { MAX_BOOKING_ATTEMPTS_PER_IP_PER_DAY } from '../src/constants/politica.js'

const SESSION_SECRET = 'segredo-de-teste-com-tamanho-suficiente'

test('falhas de vários IPs não travam o login de outro IP (dono)', async () => {
  const db = criarD1()
  for (let ip = 1; ip <= 6; ip++) {
    for (let i = 0; i < 5; i++) await registrarFalha(db, `ip-atacante-${ip}`)
  }
  assert.equal(await estaBloqueado(db, 'ip-atacante-1'), true)
  assert.equal(await estaBloqueado(db, 'ip-do-dono'), false)
})

test('limite por IP do login continua valendo', async () => {
  const db = criarD1()
  for (let i = 0; i < 4; i++) await registrarFalha(db, 'ip-x')
  assert.equal(await estaBloqueado(db, 'ip-x'), false)
  await registrarFalha(db, 'ip-x')
  assert.equal(await estaBloqueado(db, 'ip-x'), true)
})

test('agendamento: a mesma conexão é barrada depois do limite diário; outra conexão segue', async () => {
  const env = { DB: criarD1(), SESSION_SECRET }
  for (let i = 0; i < MAX_BOOKING_ATTEMPTS_PER_IP_PER_DAY; i++) {
    await verificarLimiteDeAgendamento(env, '203.0.113.10')
  }
  await assert.rejects(verificarLimiteDeAgendamento(env, '203.0.113.10'), { status: 429 })
  await verificarLimiteDeAgendamento(env, '203.0.113.11')

  const linhas = env.DB.sqlite.prepare('SELECT ip_hash FROM booking_attempts').all()
  assert.ok(linhas.every((l) => !l.ip_hash.includes('203.0.113')), 'não guarda o IP em si')
})

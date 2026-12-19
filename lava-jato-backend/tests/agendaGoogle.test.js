import test from 'node:test'
import assert from 'node:assert/strict'
import { criarD1, inserirAgendamento } from './d1Falso.js'
import { aplicarPrazoDeGuarda } from '../src/services/retencaoService.js'
import { apagarDados } from '../src/services/titularService.js'
import { addDays, nowBRT } from '../src/utils/time.js'
import { RETENTION_DAYS } from '../src/constants/politica.js'

// Google Agenda falsa: nenhuma chamada sai da máquina. A chave da conta de serviço
// é gerada na hora, só para o teste.
const eventos = new Set()
let agendaFalhando = false

async function contaDeServicoFalsa() {
  const { privateKey } = await crypto.subtle.generateKey(
    { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' },
    true,
    ['sign', 'verify'],
  )
  const der = Buffer.from(await crypto.subtle.exportKey('pkcs8', privateKey)).toString('base64')
  return JSON.stringify({
    client_email: 'teste@projeto-falso.iam.gserviceaccount.com',
    private_key: `-----BEGIN PRIVATE KEY-----\n${der}\n-----END PRIVATE KEY-----\n`,
  })
}

globalThis.fetch = async (url, init = {}) => {
  const endereco = String(url)
  if (endereco.startsWith('https://oauth2.googleapis.com/token'))
    return Response.json({ access_token: 'token-falso', expires_in: 3600 })
  if (endereco.startsWith('https://www.googleapis.com/calendar/') && init.method === 'DELETE') {
    if (agendaFalhando) return new Response(null, { status: 503 })
    const id = decodeURIComponent(endereco.split('/').pop())
    return new Response(null, { status: eventos.delete(id) ? 204 : 404 })
  }
  throw new Error(`fetch inesperado no teste: ${endereco}`)
}

const criarEnv = async () => ({
  DB: criarD1(),
  GOOGLE_SERVICE_ACCOUNT_JSON: await contaDeServicoFalsa(),
  GOOGLE_CALENDAR_ID: 'agenda-falsa@example.com',
})

const ID_ANTIGO = 'a'.repeat(32)
const ID_RECENTE = 'b'.repeat(32)
const dataAntiga = () => addDays(nowBRT().date, -(RETENTION_DAYS + 20))
const dataRecente = () => addDays(nowBRT().date, -10)

test('prazo de guarda tira o evento da Agenda antes de anonimizar', async () => {
  const env = await criarEnv()
  agendaFalhando = false
  inserirAgendamento(env.DB, { id: ID_ANTIGO, date: dataAntiga() })
  inserirAgendamento(env.DB, { id: ID_RECENTE, date: dataRecente() })
  eventos.add(ID_ANTIGO).add(ID_RECENTE)

  await aplicarPrazoDeGuarda(env)

  assert.equal(eventos.has(ID_ANTIGO), false)
  assert.equal(eventos.has(ID_RECENTE), true)
  const antigo = env.DB.sqlite.prepare('SELECT name, phone FROM bookings WHERE id = ?').get(ID_ANTIGO)
  assert.deepEqual({ ...antigo }, { name: '[removido]', phone: '' })
  eventos.clear()
})

test('prazo de guarda: se a Agenda falhar, não anonimiza (tenta de novo depois)', async () => {
  const env = await criarEnv()
  inserirAgendamento(env.DB, { id: ID_ANTIGO, date: dataAntiga() })
  eventos.add(ID_ANTIGO)

  agendaFalhando = true
  await assert.rejects(aplicarPrazoDeGuarda(env))
  assert.equal(env.DB.sqlite.prepare('SELECT phone FROM bookings WHERE id = ?').get(ID_ANTIGO).phone, '32999990001')

  agendaFalhando = false
  await aplicarPrazoDeGuarda(env)
  assert.equal(eventos.has(ID_ANTIGO), false)
  assert.equal(env.DB.sqlite.prepare('SELECT phone FROM bookings WHERE id = ?').get(ID_ANTIGO).phone, '')
  eventos.clear()
})

test('exclusão do titular: falha do Google não apaga nada; repetir conclui', async () => {
  const env = await criarEnv()
  inserirAgendamento(env.DB, { id: ID_RECENTE, date: dataRecente(), phone: '32999990007' })
  eventos.add(ID_RECENTE)

  agendaFalhando = true
  await assert.rejects(apagarDados(env, '32999990007'), { status: 503 })
  assert.ok(env.DB.sqlite.prepare('SELECT id FROM bookings WHERE id = ?').get(ID_RECENTE), 'registro continua no banco')

  agendaFalhando = false
  assert.equal(await apagarDados(env, '32999990007'), 1)
  assert.equal(eventos.has(ID_RECENTE), false)
  assert.equal(env.DB.sqlite.prepare('SELECT id FROM bookings WHERE id = ?').get(ID_RECENTE), undefined)
})

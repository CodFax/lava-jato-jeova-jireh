import test from 'node:test'
import assert from 'node:assert/strict'
import { createApp } from '../src/app.js'
import { criarValorDeSessao } from '../src/services/sessaoService.js'

// Testes HTTP que não chegam ao banco: as proteções barram antes.
// Valores falsos, só para teste.
const env = {
  GOOGLE_OAUTH_CLIENT_ID: 'teste.apps.googleusercontent.com',
  GOOGLE_OAUTH_CLIENT_SECRET: 'segredo-falso',
  ADMIN_EMAILS: 'dono@gmail.com',
  SESSION_SECRET: 'segredo-de-teste-com-tamanho-suficiente',
}
const app = createApp()
const pedir = (path, init = {}, ambiente = env) => app.request(`https://site.test${path}`, init, ambiente)

test('painel sem sessão responde 401', async () => {
  const res = await pedir('/api/painel/sessao')
  assert.equal(res.status, 401)
  assert.equal(res.headers.get('cache-control'), 'no-store')
})

test('painel com sessão de e-mail não autorizado responde 401', async () => {
  const intruso = await criarValorDeSessao(env, 'intruso@gmail.com')
  const res = await pedir('/api/painel/sessao', { headers: { cookie: `lj_sessao=${intruso}` } })
  assert.equal(res.status, 401)
})

test('painel com sessão do dono responde 200', async () => {
  const dono = await criarValorDeSessao(env, 'dono@gmail.com')
  const res = await pedir('/api/painel/sessao', { headers: { cookie: `lj_sessao=${dono}` } })
  assert.equal(res.status, 200)
  assert.equal((await res.json()).email, 'dono@gmail.com')
})

test('escrita sem JSON é recusada (proteção CSRF)', async () => {
  const res = await pedir('/api/agendamentos', { method: 'POST', headers: { 'content-type': 'text/plain' }, body: '{}' })
  assert.equal(res.status, 415)
})

test('Content-Type que só contém "application/json" no meio é recusado', async () => {
  const res = await pedir('/api/agendamentos', {
    method: 'POST',
    headers: { 'content-type': 'text/plain; charset=application/json' },
    body: '{}',
  })
  assert.equal(res.status, 415)
})

test('corpo acima do limite é recusado', async () => {
  const body = JSON.stringify({ name: 'x'.repeat(20 * 1024) })
  const res = await pedir('/api/agendamentos', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'content-length': String(body.length) },
    body,
  })
  assert.equal(res.status, 413)
})

test('rota inexistente responde 404 em JSON com cabeçalhos de segurança', async () => {
  const res = await pedir('/api/nao-existe')
  assert.equal(res.status, 404)
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff')
  assert.ok((await res.json()).error)
})

test('login redireciona ao Google com state, nonce e PKCE', async () => {
  const res = await pedir('/api/auth/login')
  assert.equal(res.status, 302)
  const destino = new URL(res.headers.get('location'))
  assert.equal(destino.hostname, 'accounts.google.com')
  assert.equal(destino.searchParams.get('redirect_uri'), 'https://site.test/api/auth/callback')
  assert.equal(destino.searchParams.get('code_challenge_method'), 'S256')
  assert.ok(destino.searchParams.get('state'))
  assert.ok(destino.searchParams.get('nonce'))

  const cookie = res.headers.get('set-cookie')
  for (const atributo of ['HttpOnly', 'Secure', 'SameSite=Lax', 'Path=/api/auth/callback']) {
    assert.ok(cookie.includes(atributo), atributo)
  }
})

test('login sem configuração responde 503', async () => {
  const res = await pedir('/api/auth/login', {}, {})
  assert.equal(res.status, 503)
})

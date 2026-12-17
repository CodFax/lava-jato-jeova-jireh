import test from 'node:test'
import assert from 'node:assert/strict'
import { assinar, verificarAssinatura, criarValorDeSessao, emailDaSessao } from '../src/services/sessaoService.js'

// Valores falsos, só para teste.
const env = { SESSION_SECRET: 'segredo-de-teste-com-tamanho-suficiente', ADMIN_EMAILS: 'Dono@Gmail.com, outro@exemplo.com' }
const agora = () => Date.now() / 1000

test('valor assinado volta igual e expira', async () => {
  const valor = await assinar(env, { a: 1, exp: agora() + 60 })
  assert.equal((await verificarAssinatura(env, valor)).a, 1)
  assert.equal(await verificarAssinatura(env, await assinar(env, { a: 1, exp: agora() - 1 })), null)
})

test('assinatura adulterada ou de outro segredo é recusada', async () => {
  const valor = await assinar(env, { e: 'dono@gmail.com', exp: agora() + 60 })
  const [payload] = valor.split('.')
  assert.equal(await verificarAssinatura(env, `${payload}.AAAA`), null)
  assert.equal(await verificarAssinatura({ SESSION_SECRET: 'outro-segredo-qualquer-0123456789' }, valor), null)
  assert.equal(await verificarAssinatura(env, 'lixo'), null)
  assert.equal(await verificarAssinatura(env, undefined), null)
})

test('sessão vale só para e-mail autorizado', async () => {
  const dono = await criarValorDeSessao(env, 'dono@gmail.com')
  assert.equal(await emailDaSessao(env, dono), 'dono@gmail.com')

  // E-mail removido da lista perde o acesso na hora, mesmo com sessão ainda válida.
  assert.equal(await emailDaSessao({ ...env, ADMIN_EMAILS: 'outro@exemplo.com' }, dono), null)

  const intruso = await criarValorDeSessao(env, 'intruso@gmail.com')
  assert.equal(await emailDaSessao(env, intruso), null)
})

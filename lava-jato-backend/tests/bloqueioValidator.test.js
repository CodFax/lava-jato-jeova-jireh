import test from 'node:test'
import assert from 'node:assert/strict'
import { validarNovoBloqueio } from '../src/validators/bloqueioValidator.js'

test('aceita bloqueio de até 120 dias', () => {
  const dados = validarNovoBloqueio({ from: '2027-01-01', to: '2027-04-30' }) // 120 dias
  assert.equal(dados.to, '2027-04-30')
})

test('recusa bloqueio acima de 120 dias em vez de cortar', () => {
  assert.throws(() => validarNovoBloqueio({ from: '2027-01-01', to: '2027-05-01' }), { status: 400 }) // 121 dias
})

test('recusa data de bloqueio que não existe', () => {
  assert.throws(() => validarNovoBloqueio({ from: '2027-02-30' }), { status: 400 })
})

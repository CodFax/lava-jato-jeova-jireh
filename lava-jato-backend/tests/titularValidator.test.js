import test from 'node:test'
import assert from 'node:assert/strict'
import { validarCorrecao } from '../src/validators/titularValidator.js'

test('corrige só o nome mantendo o WhatsApp', () => {
  assert.deepEqual(validarCorrecao({ phone: '(32) 99999-0000', name: '  Ana   Souza ' }), {
    phone: '32999990000',
    name: 'Ana Souza',
    newPhone: '32999990000',
  })
})

test('corrige só o WhatsApp mantendo o nome', () => {
  assert.deepEqual(validarCorrecao({ phone: '32999990000', newPhone: '(32) 98888-1111' }), {
    phone: '32999990000',
    name: null,
    newPhone: '32988881111',
  })
})

test('recusa correção sem mudança ou com dados inválidos', () => {
  assert.throws(() => validarCorrecao({ phone: '32999990000' }), { status: 400 })
  assert.throws(() => validarCorrecao({ phone: '32999990000', newPhone: '32999990000' }), { status: 400 })
  assert.throws(() => validarCorrecao({ phone: '32999990000', newPhone: '123' }), { status: 400 })
  assert.throws(() => validarCorrecao({ phone: '32999990000', name: 'x' }), { status: 400 })
  assert.throws(() => validarCorrecao({ phone: 'abc', name: 'Ana' }), { status: 400 })
  assert.throws(() => validarCorrecao(null), { status: 400 })
})

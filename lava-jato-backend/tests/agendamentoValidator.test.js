import test from 'node:test'
import assert from 'node:assert/strict'
import { validarNovoAgendamento } from '../src/validators/agendamentoValidator.js'
import { POLICY_VERSION } from '../src/constants/politica.js'

const valido = {
  serviceId: 'lavagem-simples',
  date: '2026-12-17',
  time: '09:00',
  name: '  Maria   da Silva ',
  phone: '(32) 99999-0000',
  consent: true,
  consentVersion: POLICY_VERSION,
}

test('normaliza nome e telefone', () => {
  const dados = validarNovoAgendamento(valido)
  assert.equal(dados.name, 'Maria da Silva')
  assert.equal(dados.phone, '32999990000')
  assert.equal(dados.isBot, false)
})

test('exige aceite da versão atual da política', () => {
  assert.throws(() => validarNovoAgendamento({ ...valido, consent: false }), { status: 400 })
  assert.throws(() => validarNovoAgendamento({ ...valido, consent: 'true' }), { status: 400 })
  assert.throws(() => validarNovoAgendamento({ ...valido, consentVersion: '2020-01-01' }), { status: 400 })
})

test('recusa telefone, data e nome inválidos', () => {
  assert.throws(() => validarNovoAgendamento({ ...valido, phone: '123' }), { status: 400 })
  assert.throws(() => validarNovoAgendamento({ ...valido, date: '17/12/2026' }), { status: 400 })
  assert.throws(() => validarNovoAgendamento({ ...valido, time: '9h' }), { status: 400 })
  assert.throws(() => validarNovoAgendamento({ ...valido, name: 'x' }), { status: 400 })
  assert.throws(() => validarNovoAgendamento(null), { status: 400 })
})

test('campo-isca preenchido marca como robô', () => {
  assert.equal(validarNovoAgendamento({ ...valido, website: 'http://spam' }).isBot, true)
})

import { lerCorpoJson, ipDoCliente } from '../utils/request.js'
import { runInBackground } from '../utils/backgroundTask.js'
import { validarNovoAgendamento } from '../validators/agendamentoValidator.js'
import { criarAgendamento, listarFuturos, cancelarAgendamento } from '../services/agendamentoService.js'
import { verificarLimiteDeAgendamento } from '../services/limiteAgendamentoService.js'

// POST /api/agendamentos (público)
export async function criar(c) {
  const dados = validarNovoAgendamento(await lerCorpoJson(c))
  // Robô preencheu o campo-isca: responde "ok" sem gravar, para não ensinar o robô.
  if (dados.isBot) return c.json({ ok: true })

  await verificarLimiteDeAgendamento(c.env, ipDoCliente(c))
  const { booking, tarefasPosteriores } = await criarAgendamento(c.env, dados)
  runInBackground(c, 'agendamento:posterior', tarefasPosteriores)
  return c.json({ ok: true, booking })
}

// GET /api/painel/agendamentos
export async function listar(c) {
  return c.json({ bookings: await listarFuturos(c.env.DB) })
}

// DELETE /api/painel/agendamentos/:id
export async function cancelar(c) {
  const removerDaAgenda = await cancelarAgendamento(c.env, c.req.param('id'))
  runInBackground(c, 'agendamento:cancelar', removerDaAgenda)
  return c.json({ ok: true })
}

import { lerCorpoJson } from '../utils/request.js'
import { validarNovoBloqueio } from '../validators/bloqueioValidator.js'
import { listarBloqueiosFuturos, criarBloqueio, removerBloqueio } from '../services/bloqueioService.js'

// GET /api/painel/bloqueios
export async function listar(c) {
  return c.json({ blocks: await listarBloqueiosFuturos(c.env.DB) })
}

// POST /api/painel/bloqueios
export async function criar(c) {
  const agendamentosNoPeriodo = await criarBloqueio(c.env.DB, validarNovoBloqueio(await lerCorpoJson(c)))
  return c.json({ ok: true, existingBookingsInRange: agendamentosNoPeriodo })
}

// DELETE /api/painel/bloqueios/:id
export async function remover(c) {
  await removerBloqueio(c.env.DB, c.req.param('id'))
  return c.json({ ok: true })
}

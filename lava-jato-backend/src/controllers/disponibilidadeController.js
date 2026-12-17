import { consultarProximosDias } from '../services/disponibilidadeService.js'

// GET /api/disponibilidade
export async function consultar(c) {
  return c.json(await consultarProximosDias(c.env.DB))
}

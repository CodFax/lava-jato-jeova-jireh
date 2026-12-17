import * as servicoRepository from '../repositories/servicoRepository.js'

// GET /api/servicos
export async function listar(c) {
  return c.json({ services: await servicoRepository.listarAtivos(c.env.DB) })
}

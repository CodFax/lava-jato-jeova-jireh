import { AppError } from './AppError.js'

export async function lerCorpoJson(c) {
  try {
    return await c.req.json()
  } catch {
    throw new AppError(400, 'Requisição inválida.')
  }
}

export function ipDoCliente(c) {
  return c.req.header('cf-connecting-ip') || null
}

export function origemDaRequisicao(c) {
  return new URL(c.req.url).origin
}

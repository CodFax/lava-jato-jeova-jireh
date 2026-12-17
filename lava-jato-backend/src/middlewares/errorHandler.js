import { HTTPException } from 'hono/http-exception'
import { AppError } from '../utils/AppError.js'
import { logError } from '../utils/logger.js'

// Erro de negócio → mensagem clara. Qualquer outro → mensagem genérica para o
// usuário e log técnico (rota + mensagem, sem corpo nem dado pessoal).
export function errorHandler(error, c) {
  if (error instanceof AppError) return c.json({ error: error.message }, error.status)
  if (error instanceof HTTPException) return c.json({ error: 'Requisição inválida.' }, error.status)

  logError('api', error, { route: c.req.path, method: c.req.method })
  return c.json({ error: 'Erro interno. Tente novamente em instantes.' }, 500)
}

export function notFoundHandler(c) {
  return c.json({ error: 'Rota não encontrada.' }, 404)
}

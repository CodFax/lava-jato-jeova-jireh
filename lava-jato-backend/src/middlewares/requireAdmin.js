import { getCookie } from 'hono/cookie'
import { SESSION_COOKIE, emailDaSessao } from '../services/sessaoService.js'

// Protege TODAS as rotas do painel: valida a sessão e a permissão a cada requisição.
// Esconder botão no front não é segurança; a autorização real acontece aqui.
export async function requireAdmin(c, next) {
  const email = await emailDaSessao(c.env, getCookie(c, SESSION_COOKIE))
  if (!email) return c.json({ error: 'Não autorizado.' }, 401)
  c.set('adminEmail', email)
  await next()
}

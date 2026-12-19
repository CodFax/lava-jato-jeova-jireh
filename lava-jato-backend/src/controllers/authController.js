import { getCookie, setCookie, deleteCookie } from 'hono/cookie'
import { isPainelConfigured } from '../config/env.js'
import { SESSION_MAX_AGE_SECONDS } from '../constants/politica.js'
import { logError } from '../utils/logger.js'
import { ipDoCliente, origemDaRequisicao } from '../utils/request.js'
import { iniciarLogin, concluirLogin } from '../services/googleOAuthService.js'
import { SESSION_COOKIE, criarValorDeSessao, verificarAssinatura } from '../services/sessaoService.js'
import { identificarIp, estaBloqueado, registrarFalha, limparFalhas } from '../services/limiteTentativasService.js'

const FLUXO_COOKIE = 'lj_oauth'
const FLUXO_PATH = '/api/auth/callback'

// Cookie de sessão: HttpOnly (JS não lê), Secure (só HTTPS), SameSite=Strict (anti-CSRF).
const opcoesSessao = { httpOnly: true, secure: true, sameSite: 'Strict', path: '/' }

// Volta para o painel com um código de erro genérico (sem detalhes técnicos na URL).
function voltarAoPainel(c, erro) {
  deleteCookie(c, FLUXO_COOKIE, { path: FLUXO_PATH, secure: true })
  return c.redirect(erro ? `/painel?erro=${erro}` : '/painel', 302)
}

// GET /api/auth/login — redireciona para a tela de login do Google.
export async function login(c) {
  if (!isPainelConfigured(c.env)) return c.json({ error: 'Painel indisponível.' }, 503)

  const { url, fluxoAssinado, validade } = await iniciarLogin(c.env, origemDaRequisicao(c))
  // SameSite=Lax: a volta do Google é uma navegação vinda de outro site (Strict não seria enviado).
  setCookie(c, FLUXO_COOKIE, fluxoAssinado, { httpOnly: true, secure: true, sameSite: 'Lax', path: FLUXO_PATH, maxAge: validade })
  c.header('Cache-Control', 'no-store')
  return c.redirect(url, 302)
}

// GET /api/auth/callback — o Google devolve o usuário aqui.
export async function callback(c) {
  const db = c.env.DB
  const ipHash = await identificarIp(c.env, ipDoCliente(c))
  if (await estaBloqueado(db, ipHash)) return voltarAoPainel(c, 'tentativas')

  const fluxo = await verificarAssinatura(c.env, getCookie(c, FLUXO_COOKIE))
  const code = c.req.query('code')
  if (!fluxo || !code || c.req.query('state') !== fluxo.state) {
    await registrarFalha(db, ipHash)
    return voltarAoPainel(c, 'sessao')
  }

  let email
  try {
    email = await concluirLogin(c.env, { origin: origemDaRequisicao(c), code, fluxo })
  } catch (error) {
    logError('auth:callback', error)
    await registrarFalha(db, ipHash)
    return voltarAoPainel(c, 'google')
  }
  if (!email) {
    await registrarFalha(db, ipHash)
    return voltarAoPainel(c, 'negado')
  }

  await limparFalhas(db, ipHash)
  setCookie(c, SESSION_COOKIE, await criarValorDeSessao(c.env, email), { ...opcoesSessao, maxAge: SESSION_MAX_AGE_SECONDS })
  return voltarAoPainel(c, null)
}

// POST /api/auth/logout
export function logout(c) {
  deleteCookie(c, SESSION_COOKIE, opcoesSessao)
  return c.json({ ok: true })
}

// GET /api/painel/sessao — só responde se o requireAdmin aprovou.
export function sessao(c) {
  return c.json({ ok: true, email: c.get('adminEmail') })
}

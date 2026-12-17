import { getAdminEmails, getSessionSecret } from '../config/env.js'
import { SESSION_MAX_AGE_SECONDS } from '../constants/politica.js'
import { base64UrlEncode, base64UrlDecodeToString, hmacSha256, timingSafeEqual } from '../utils/crypto.js'

// Valores assinados (HMAC-SHA256) usados no cookie de sessão e no fluxo OAuth.
// Formato: base64url(JSON) + "." + assinatura. Todo valor tem "exp" (expiração).

export const SESSION_COOKIE = 'lj_sessao'

export async function assinar(env, dados) {
  const payload = base64UrlEncode(JSON.stringify(dados))
  return `${payload}.${await hmacSha256(getSessionSecret(env), payload)}`
}

export async function verificarAssinatura(env, valor) {
  const secret = getSessionSecret(env)
  if (!valor || !secret) return null
  const [payload, assinatura] = String(valor).split('.')
  if (!payload || !assinatura) return null
  if (!(await timingSafeEqual(secret, assinatura, await hmacSha256(secret, payload)))) return null
  try {
    const dados = JSON.parse(base64UrlDecodeToString(payload))
    return dados.exp > Date.now() / 1000 ? dados : null
  } catch {
    return null
  }
}

export function criarValorDeSessao(env, email) {
  return assinar(env, { e: email, exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS })
}

// Valida sessão E permissão: se o e-mail sair de ADMIN_EMAILS, o acesso cai na hora.
export async function emailDaSessao(env, valorDoCookie) {
  const sessao = await verificarAssinatura(env, valorDoCookie)
  if (!sessao?.e) return null
  return getAdminEmails(env).includes(sessao.e) ? sessao.e : null
}

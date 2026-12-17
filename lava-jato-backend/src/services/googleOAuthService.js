import { getAdminEmails, getOAuthConfig } from '../config/env.js'
import { base64UrlDecodeToString, randomToken, sha256Base64Url } from '../utils/crypto.js'
import { assinar } from './sessaoService.js'

// Login do painel com Google: OAuth 2.0 Authorization Code + PKCE, com state e nonce.
// O sistema não guarda senha nenhuma; o Google cuida da senha e do 2FA do dono.

const ISSUERS = ['https://accounts.google.com', 'accounts.google.com']
const FLUXO_VALIDADE_SEGUNDOS = 600

export const callbackUrl = (origin) => `${origin}/api/auth/callback`

export async function iniciarLogin(env, origin) {
  const { clientId } = getOAuthConfig(env)
  const state = randomToken()
  const nonce = randomToken()
  const verifier = randomToken()

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: callbackUrl(origin),
    response_type: 'code',
    scope: 'openid email',
    state,
    nonce,
    code_challenge: await sha256Base64Url(verifier),
    code_challenge_method: 'S256',
    prompt: 'select_account',
  })

  const fluxoAssinado = await assinar(env, {
    state,
    nonce,
    verifier,
    exp: Math.floor(Date.now() / 1000) + FLUXO_VALIDADE_SEGUNDOS,
  })
  return { url: `https://accounts.google.com/o/oauth2/v2/auth?${params}`, fluxoAssinado, validade: FLUXO_VALIDADE_SEGUNDOS }
}

function lerClaims(idToken) {
  const parte = String(idToken || '').split('.')[1]
  if (!parte) return null
  try {
    return JSON.parse(base64UrlDecodeToString(parte))
  } catch {
    return null
  }
}

// Troca o código direto no endpoint do Google (TLS). Pela especificação OpenID Connect
// (Core 3.1.3.7), um id_token recebido assim dispensa checar assinatura; validamos o resto.
// Retorna o e-mail autorizado, ou null.
export async function concluirLogin(env, { origin, code, fluxo }) {
  const { clientId, clientSecret } = getOAuthConfig(env)
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: callbackUrl(origin),
      grant_type: 'authorization_code',
      code_verifier: fluxo.verifier,
    }),
  })
  if (!res.ok) throw new Error(`Google token HTTP ${res.status}`)

  const claims = lerClaims((await res.json()).id_token)
  const email = String(claims?.email || '').toLowerCase()
  const valido =
    claims &&
    claims.aud === clientId &&
    ISSUERS.includes(claims.iss) &&
    claims.exp > Date.now() / 1000 &&
    claims.nonce === fluxo.nonce &&
    claims.email_verified === true

  return valido && getAdminEmails(env).includes(email) ? email : null
}

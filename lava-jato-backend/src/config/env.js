// Único lugar que lê variáveis de ambiente. Os valores vêm de secrets do Cloudflare
// (produção) ou do arquivo .dev.vars (desenvolvimento) — nunca do código.

export function getOAuthConfig(env) {
  return {
    clientId: env.GOOGLE_OAUTH_CLIENT_ID,
    clientSecret: env.GOOGLE_OAUTH_CLIENT_SECRET,
  }
}

export function getSessionSecret(env) {
  return env.SESSION_SECRET
}

export function getAdminEmails(env) {
  return String(env.ADMIN_EMAILS || '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean)
}

export function isPainelConfigured(env) {
  const oauth = getOAuthConfig(env)
  return Boolean(oauth.clientId && oauth.clientSecret && getSessionSecret(env) && getAdminEmails(env).length)
}

export function getCalendarConfig(env) {
  if (!env.GOOGLE_SERVICE_ACCOUNT_JSON || !env.GOOGLE_CALENDAR_ID) return null
  return { serviceAccountJson: env.GOOGLE_SERVICE_ACCOUNT_JSON, calendarId: env.GOOGLE_CALENDAR_ID }
}

export function getMailConfig(env) {
  if (!env.RESEND_API_KEY || !env.OWNER_EMAIL) return null
  return { apiKey: env.RESEND_API_KEY, to: env.OWNER_EMAIL, from: env.MAIL_FROM || 'onboarding@resend.dev' }
}

import { getCalendarConfig } from '../config/env.js'
import { base64UrlEncode } from '../utils/crypto.js'
import { toMinutes, fromMinutes } from '../utils/time.js'

// Espelha os agendamentos na Google Agenda do dono (o app do Google avisa no celular).
// Opcional: sem GOOGLE_SERVICE_ACCOUNT_JSON / GOOGLE_CALENDAR_ID, não faz nada.

let tokenCache = null // { token, expiresAt }

async function obterAccessToken(serviceAccountJson) {
  if (tokenCache && tokenCache.expiresAt > Date.now() + 60_000) return tokenCache.token

  const conta = JSON.parse(serviceAccountJson)
  const agora = Math.floor(Date.now() / 1000)
  const header = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const claims = base64UrlEncode(
    JSON.stringify({
      iss: conta.client_email,
      scope: 'https://www.googleapis.com/auth/calendar.events',
      aud: 'https://oauth2.googleapis.com/token',
      iat: agora,
      exp: agora + 3600,
    }),
  )
  const pem = conta.private_key.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '')
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0))
  const chave = await crypto.subtle.importKey('pkcs8', der, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign'])
  const assinatura = base64UrlEncode(
    await crypto.subtle.sign('RSASSA-PKCS1-v1_5', chave, new TextEncoder().encode(`${header}.${claims}`)),
  )

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${header}.${claims}.${assinatura}`,
    }),
  })
  if (!res.ok) throw new Error(`Google token HTTP ${res.status}`)
  const data = await res.json()
  tokenCache = { token: data.access_token, expiresAt: Date.now() + data.expires_in * 1000 }
  return tokenCache.token
}

const urlEventos = (calendarId) =>
  `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events`

// O id do evento é o id do agendamento (hex minúsculo): criar de novo não duplica.
export async function criarEvento(env, booking, servico) {
  const config = getCalendarConfig(env)
  if (!config) return

  const fim = fromMinutes(Math.min(toMinutes(booking.time) + servico.duration_min, 23 * 60 + 59))
  const res = await fetch(urlEventos(config.calendarId), {
    method: 'POST',
    headers: {
      authorization: `Bearer ${await obterAccessToken(config.serviceAccountJson)}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      id: booking.id,
      summary: `${servico.name} — ${booking.name}`,
      description: `Cliente: ${booking.name}\nWhatsApp: ${booking.phone}\nAgendado pelo site.`,
      start: { dateTime: `${booking.date}T${booking.time}:00`, timeZone: 'America/Sao_Paulo' },
      end: { dateTime: `${booking.date}T${fim}:00`, timeZone: 'America/Sao_Paulo' },
      reminders: { useDefault: false, overrides: [{ method: 'popup', minutes: 30 }] },
    }),
  })
  if (!res.ok && res.status !== 409) throw new Error(`Calendar insert HTTP ${res.status}`)
}

// Atualiza nome e WhatsApp de um evento já criado (correção de dados do titular).
export async function atualizarDadosDoCliente(env, booking) {
  const config = getCalendarConfig(env)
  if (!config) return

  const res = await fetch(`${urlEventos(config.calendarId)}/${encodeURIComponent(booking.id)}`, {
    method: 'PATCH',
    headers: {
      authorization: `Bearer ${await obterAccessToken(config.serviceAccountJson)}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      summary: `${booking.service_name} — ${booking.name}`,
      description: `Cliente: ${booking.name}\nWhatsApp: ${booking.phone}\nAgendado pelo site.`,
    }),
  })
  if (!res.ok && res.status !== 404 && res.status !== 410) throw new Error(`Calendar patch HTTP ${res.status}`)
}

export async function removerEvento(env, id) {
  const config = getCalendarConfig(env)
  if (!config) return

  const res = await fetch(`${urlEventos(config.calendarId)}/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { authorization: `Bearer ${await obterAccessToken(config.serviceAccountJson)}` },
  })
  if (!res.ok && res.status !== 404 && res.status !== 410) throw new Error(`Calendar delete HTTP ${res.status}`)
}

import { getMailConfig } from '../config/env.js'

// Aviso por e-mail ao dono via Resend. Opcional: sem RESEND_API_KEY/OWNER_EMAIL, não faz nada.
export async function avisarDono(env, subject, text) {
  const config = getMailConfig(env)
  if (!config) return

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${config.apiKey}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: config.from, to: [config.to], subject, text }),
  })
  if (!res.ok) throw new Error(`Resend HTTP ${res.status}`)
}

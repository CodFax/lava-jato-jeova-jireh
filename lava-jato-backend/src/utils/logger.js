// Log estruturado e enxuto. Regra: NUNCA registrar senha, token, cookie, corpo de
// requisição ou dado pessoal (nome, WhatsApp, e-mail de cliente). Só contexto técnico.
export function logError(context, error, extra = {}) {
  console.error(
    JSON.stringify({
      level: 'error',
      context,
      message: String(error?.message || error).slice(0, 300),
      ...extra,
    }),
  )
}

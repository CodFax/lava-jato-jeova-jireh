// Defesa extra contra CSRF (além do cookie SameSite=Strict): requisições que
// alteram dados só são aceitas com Content-Type application/json.
const SEM_CORPO = ['GET', 'HEAD', 'DELETE', 'OPTIONS']

// Compara o tipo exato: "text/plain; charset=application/json" não pode passar.
const ehJson = (contentType) => (contentType || '').split(';')[0].trim().toLowerCase() === 'application/json'

export async function jsonOnly(c, next) {
  if (!SEM_CORPO.includes(c.req.method) && !ehJson(c.req.header('content-type'))) {
    return c.json({ error: 'Requisição inválida.' }, 415)
  }
  await next()
}

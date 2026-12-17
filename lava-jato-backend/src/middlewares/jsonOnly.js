// Defesa extra contra CSRF (além do cookie SameSite=Strict): requisições que
// alteram dados só são aceitas com Content-Type application/json.
const SEM_CORPO = ['GET', 'HEAD', 'DELETE', 'OPTIONS']

export async function jsonOnly(c, next) {
  if (!SEM_CORPO.includes(c.req.method) && !(c.req.header('content-type') || '').includes('application/json')) {
    return c.json({ error: 'Requisição inválida.' }, 415)
  }
  await next()
}

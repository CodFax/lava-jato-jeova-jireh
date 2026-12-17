// Respostas da API nunca ficam em cache (navegador ou intermediários),
// nem são indexadas por buscadores.
export async function noStore(c, next) {
  await next()
  c.header('Cache-Control', 'no-store')
  c.header('X-Robots-Tag', 'noindex, nofollow')
}

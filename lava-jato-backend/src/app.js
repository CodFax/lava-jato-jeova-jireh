import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import { secureHeaders } from 'hono/secure-headers'
import { MAX_BODY_BYTES } from './constants/politica.js'
import { errorHandler, notFoundHandler } from './middlewares/errorHandler.js'
import { noStore } from './middlewares/noStore.js'
import { registrarRotas } from './routes/index.js'

// Monta a aplicação. É usada tanto pelo Cloudflare (src/index.js)
// quanto pelo servidor Node de desenvolvimento (src/server.js).
export function createApp() {
  const app = new Hono()

  app.use('/api/*', secureHeaders())
  app.use('/api/*', noStore)
  app.use(
    '/api/*',
    bodyLimit({
      maxSize: MAX_BODY_BYTES,
      onError: (c) => c.json({ error: 'Requisição muito grande.' }, 413),
    }),
  )

  registrarRotas(app)

  app.notFound(notFoundHandler)
  app.onError(errorHandler)
  return app
}

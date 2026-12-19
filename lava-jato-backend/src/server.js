// Servidor de DESENVOLVIMENTO em Node. Usa o mesmo app de produção e pega o banco
// D1 local + as variáveis do .dev.vars pelo getPlatformProxy do wrangler.
import { serve } from '@hono/node-server'
import { getPlatformProxy } from 'wrangler'
import { createApp } from './app.js'

const PORT = Number(process.env.PORT) || 8787

const { env, ctx, dispose } = await getPlatformProxy({ persist: true })
const app = createApp()

// Só nesta máquina: o servidor de desenvolvimento não deve ficar visível na rede local.
const server = serve({ fetch: (request) => app.fetch(request, env, ctx), port: PORT, hostname: '127.0.0.1' }, (info) => {
  console.log(`API do Lava Jato rodando em http://127.0.0.1:${info.port}/api`)
})

async function encerrar() {
  server.close()
  await dispose()
  process.exit(0)
}
process.on('SIGINT', encerrar)
process.on('SIGTERM', encerrar)

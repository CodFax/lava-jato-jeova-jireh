import { createApp } from './app.js'
import { aplicarPrazoDeGuarda } from './services/retencaoService.js'
import { logError } from './utils/logger.js'

// Entrada de produção (Cloudflare Workers). Recebe só /api/* (ver run_worker_first
// no wrangler.toml); o resto do site é servido direto dos arquivos do front-end.
const app = createApp()

export default {
  fetch: app.fetch,
  // Cron Trigger diário (wrangler.toml): aplica o prazo de guarda mesmo sem agendamentos novos.
  scheduled(_evento, env, ctx) {
    ctx.waitUntil(aplicarPrazoDeGuarda(env).catch((error) => logError('retencao:cron', error)))
  },
}

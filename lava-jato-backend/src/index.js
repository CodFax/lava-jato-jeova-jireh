import { createApp } from './app.js'

// Entrada de produção (Cloudflare Workers). Recebe só /api/* (ver run_worker_first
// no wrangler.toml); o resto do site é servido direto dos arquivos do front-end.
export default createApp()

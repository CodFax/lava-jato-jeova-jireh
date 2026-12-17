// Exporta o banco D1 de produção para lava-jato-backend/backups/AAAA-MM-DD_HHMM.sql
// Uso (na raiz): npm run db:backup
//
// O arquivo tem dados pessoais de clientes: a pasta backups/ está no .gitignore.
// Guarde a cópia em local seguro (ex.: Google Drive do dono) e apague a local depois.
import { execFileSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const agora = new Date().toISOString().slice(0, 16).replace('T', '_').replace(':', '')
const pasta = join(import.meta.dirname, '..', 'backups')
const arquivo = join(pasta, `${agora}.sql`)

mkdirSync(pasta, { recursive: true })
execFileSync('npx', ['wrangler', 'd1', 'export', 'DB', '--remote', '--output', arquivo], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
})
console.log(`Backup salvo em ${arquivo}`)

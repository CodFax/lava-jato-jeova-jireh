import { DatabaseSync } from 'node:sqlite'
import { readdirSync, readFileSync } from 'node:fs'

// D1 em memória para testes: SQLite do próprio Node com as migrations reais do projeto.
// Imita só o que os repositórios usam: prepare().bind().all/first/run e batch.
export function criarD1() {
  const sqlite = new DatabaseSync(':memory:')
  const pasta = new URL('../migrations/', import.meta.url)
  for (const arquivo of readdirSync(pasta).filter((n) => n.endsWith('.sql')).sort()) {
    sqlite.exec(readFileSync(new URL(arquivo, pasta), 'utf8'))
  }

  const consulta = (sql, params = []) => ({
    bind: (...valores) => consulta(sql, valores),
    all: async () => ({ results: sqlite.prepare(sql).all(...params) }),
    first: async () => sqlite.prepare(sql).get(...params) ?? null,
    run: async () => ({ meta: { changes: Number(sqlite.prepare(sql).run(...params).changes) } }),
  })

  return {
    prepare: (sql) => consulta(sql),
    batch: (consultas) => Promise.all(consultas.map((c) => c.run())),
    sqlite,
  }
}

export function inserirAgendamento(db, { id, date, phone = '32999990001', name = 'Cliente Ficticio' }) {
  db.sqlite
    .prepare("INSERT INTO bookings (id, service_id, date, time, slot_no, name, phone) VALUES (?, 'carro', ?, '09:00', 1, ?, ?)")
    .run(id, date, name, phone)
}

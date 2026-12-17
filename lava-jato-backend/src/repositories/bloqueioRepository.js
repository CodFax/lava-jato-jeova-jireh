// Acesso ao banco: bloqueios de agenda (folgas, feriados, imprevistos).
// start_time/end_time nulos = dia inteiro.

export async function listarNoPeriodo(db, from, to) {
  const { results } = await db.prepare('SELECT * FROM blocks WHERE date BETWEEN ? AND ?').bind(from, to).all()
  return results
}

export async function listarAPartirDe(db, fromDate) {
  const { results } = await db
    .prepare('SELECT * FROM blocks WHERE date >= ? ORDER BY date, start_time')
    .bind(fromDate)
    .all()
  return results
}

export function inserirVarios(db, bloqueios) {
  return db.batch(
    bloqueios.map((b) =>
      db
        .prepare('INSERT INTO blocks (date, start_time, end_time, reason) VALUES (?, ?, ?, ?)')
        .bind(b.date, b.startTime, b.endTime, b.reason),
    ),
  )
}

export function remover(db, id) {
  return db.prepare('DELETE FROM blocks WHERE id = ?').bind(id).run()
}

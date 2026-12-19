// Acesso ao banco: agendamentos (tabela bookings).
// O índice único uq_booking_slot (date, time, slot_no) é o que impede reserva dupla.

export async function contarPorHorario(db, from, to) {
  const { results } = await db
    .prepare(
      "SELECT date, time, COUNT(*) AS n FROM bookings WHERE status = 'confirmed' AND date BETWEEN ? AND ? GROUP BY date, time",
    )
    .bind(from, to)
    .all()
  return Object.fromEntries(results.map((row) => [`${row.date}|${row.time}`, row.n]))
}

export async function contarFuturosPorTelefone(db, phone, fromDate) {
  const row = await db
    .prepare("SELECT COUNT(*) AS n FROM bookings WHERE phone = ? AND status = 'confirmed' AND date >= ?")
    .bind(phone, fromDate)
    .first()
  return row.n
}

// Lança erro com "UNIQUE" na mensagem se a vaga já estiver ocupada.
export function inserir(db, agendamento) {
  const { id, serviceId, date, time, slotNo, name, phone, consentAt, consentVersion } = agendamento
  return db
    .prepare(
      `INSERT INTO bookings (id, service_id, date, time, slot_no, name, phone, consent_at, consent_version)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .bind(id, serviceId, date, time, slotNo, name, phone, consentAt, consentVersion)
    .run()
}

// Posição do agendamento na ordem de gravação entre os confirmados do mesmo dia
// (rowid cresce a cada INSERT, e o banco grava um de cada vez).
export async function posicaoNoDia(db, id, date) {
  const row = await db
    .prepare(
      `SELECT COUNT(*) AS n FROM bookings
        WHERE date = ? AND status = 'confirmed' AND rowid <= (SELECT rowid FROM bookings WHERE id = ?)`,
    )
    .bind(date, id)
    .first()
  return row.n
}

export async function listarConfirmadosAPartirDe(db, fromDate) {
  const { results } = await db
    .prepare(
      `SELECT b.id, b.date, b.time, b.name, b.phone, s.name AS service_name, s.price_cents
         FROM bookings b JOIN services s ON s.id = b.service_id
        WHERE b.date >= ? AND b.status = 'confirmed'
        ORDER BY b.date, b.time, b.slot_no`,
    )
    .bind(fromDate)
    .all()
  return results
}

export async function cancelar(db, id) {
  const result = await db
    .prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ? AND status = 'confirmed'")
    .bind(id)
    .run()
  return result.meta.changes > 0
}

export async function contarConfirmadosNoPeriodo(db, from, to) {
  const row = await db
    .prepare("SELECT COUNT(*) AS n FROM bookings WHERE status = 'confirmed' AND date BETWEEN ? AND ?")
    .bind(from, to)
    .first()
  return row.n
}

export async function listarPorTelefone(db, phone) {
  const { results } = await db
    .prepare(
      `SELECT b.id, b.date, b.time, b.name, b.phone, b.status, b.created_at, b.consent_at, b.consent_version,
              s.name AS service_name
         FROM bookings b JOIN services s ON s.id = b.service_id
        WHERE b.phone = ? ORDER BY b.date DESC, b.time DESC`,
    )
    .bind(phone)
    .all()
  return results
}

// Corrige nome e/ou WhatsApp de todos os registros de um titular. name null mantém o atual.
export async function corrigirPorTelefone(db, phone, { name, newPhone }) {
  const result = await db
    .prepare('UPDATE bookings SET name = COALESCE(?, name), phone = ? WHERE phone = ?')
    .bind(name, newPhone, phone)
    .run()
  return result.meta.changes
}

export async function idsPorTelefone(db, phone) {
  const { results } = await db.prepare('SELECT id FROM bookings WHERE phone = ?').bind(phone).all()
  return results.map((row) => row.id)
}

export async function apagarIds(db, ids) {
  if (!ids.length) return
  await db.batch(ids.map((id) => db.prepare('DELETE FROM bookings WHERE id = ?').bind(id)))
}

// Agendamentos vencidos que ainda guardam nome e WhatsApp (em lotes, para caber no
// limite de chamadas externas por execução do Worker).
export async function idsParaAnonimizar(db, cutoffDate, limite) {
  const { results } = await db
    .prepare("SELECT id FROM bookings WHERE date < ? AND phone <> '' ORDER BY date LIMIT ?")
    .bind(cutoffDate, limite)
    .all()
  return results.map((row) => row.id)
}

export async function anonimizarIds(db, ids) {
  if (!ids.length) return
  await db.batch(
    ids.map((id) => db.prepare("UPDATE bookings SET name = '[removido]', phone = '' WHERE id = ?").bind(id)),
  )
}

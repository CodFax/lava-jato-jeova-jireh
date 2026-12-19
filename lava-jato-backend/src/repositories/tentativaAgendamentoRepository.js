// Acesso ao banco: tentativas de agendamento (guarda só um HMAC do IP, nunca o IP).

export function apagarAntesDe(db, timestamp) {
  return db.prepare('DELETE FROM booking_attempts WHERE ts < ?').bind(timestamp).run()
}

export function registrar(db, ipHash, timestamp) {
  return db.prepare('INSERT INTO booking_attempts (ip_hash, ts) VALUES (?, ?)').bind(ipHash, timestamp).run()
}

export async function contarDesde(db, timestamp, ipHash) {
  const row = await db
    .prepare('SELECT COUNT(*) AS n FROM booking_attempts WHERE ip_hash = ? AND ts >= ?')
    .bind(ipHash, timestamp)
    .first()
  return row.n
}

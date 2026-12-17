// Acesso ao banco: tentativas de login com falha (guarda só um HMAC do IP, nunca o IP).

export function apagarAntesDe(db, timestamp) {
  return db.prepare('DELETE FROM login_attempts WHERE ts < ?').bind(timestamp).run()
}

export async function contarDesde(db, timestamp, ipHash = null) {
  const row = ipHash
    ? await db.prepare('SELECT COUNT(*) AS n FROM login_attempts WHERE ip_hash = ? AND ts >= ?').bind(ipHash, timestamp).first()
    : await db.prepare('SELECT COUNT(*) AS n FROM login_attempts WHERE ts >= ?').bind(timestamp).first()
  return row.n
}

export function registrar(db, ipHash, timestamp) {
  return db.prepare('INSERT INTO login_attempts (ip_hash, ts) VALUES (?, ?)').bind(ipHash, timestamp).run()
}

export function limpar(db, ipHash) {
  return db.prepare('DELETE FROM login_attempts WHERE ip_hash = ?').bind(ipHash).run()
}

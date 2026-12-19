// Acesso ao banco: regras da agenda (settings) e horários de funcionamento (hours).

const DEFAULTS = { slot_minutes: 60, capacity: 1, max_days: 30, min_lead_minutes: 60, max_per_day: 4 }

export async function getRegras(db) {
  const { results } = await db.prepare('SELECT key, value FROM settings').all()
  const stored = Object.fromEntries(results.map((row) => [row.key, Number(row.value)]))
  return { ...DEFAULTS, ...stored }
}

export async function getHorarios(db) {
  const { results } = await db.prepare('SELECT * FROM hours ORDER BY weekday').all()
  return results
}

export function upsertRegraStatement(db, key, value) {
  return db
    .prepare('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value')
    .bind(key, String(value))
}

export function updateHorarioStatement(db, horario) {
  return db
    .prepare('UPDATE hours SET enabled = ?, open_time = ?, close_time = ?, break_start = ?, break_end = ? WHERE weekday = ?')
    .bind(
      horario.enabled ? 1 : 0,
      horario.open_time,
      horario.close_time,
      horario.break_start || null,
      horario.break_end || null,
      horario.weekday,
    )
}

// Acesso ao banco: serviços oferecidos (lavagem de carro, moto...).

export async function listarAtivos(db) {
  const { results } = await db
    .prepare('SELECT id, name, price_cents, duration_min FROM services WHERE active = 1 ORDER BY sort, name')
    .all()
  return results
}

export async function listarTodos(db) {
  const { results } = await db.prepare('SELECT * FROM services ORDER BY sort, name').all()
  return results
}

export function buscarAtivo(db, id) {
  return db.prepare('SELECT * FROM services WHERE id = ? AND active = 1').bind(String(id)).first()
}

export function updateServicoStatement(db, servico, ordem) {
  return db
    .prepare('UPDATE services SET name = ?, price_cents = ?, duration_min = ?, active = ?, sort = ? WHERE id = ?')
    .bind(servico.name, servico.price_cents, servico.duration_min, servico.active ? 1 : 0, ordem, servico.id)
}

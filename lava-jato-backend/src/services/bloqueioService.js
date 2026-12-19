import { addDays, nowBRT } from '../utils/time.js'
import * as bloqueioRepository from '../repositories/bloqueioRepository.js'
import * as agendamentoRepository from '../repositories/agendamentoRepository.js'

export function listarBloqueiosFuturos(db) {
  return bloqueioRepository.listarAPartirDe(db, nowBRT().date)
}

// Cria um bloqueio por dia do intervalo. Retorna quantos agendamentos já existem
// no período, para o painel avisar o dono.
// O tamanho do período já foi limitado no validador.
export async function criarBloqueio(db, { from, to, startTime, endTime, reason }) {
  const dias = []
  for (let d = from; d <= to; d = addDays(d, 1)) dias.push(d)

  await bloqueioRepository.inserirVarios(
    db,
    dias.map((date) => ({ date, startTime, endTime, reason })),
  )
  return agendamentoRepository.contarConfirmadosNoPeriodo(db, from, to)
}

export function removerBloqueio(db, id) {
  return bloqueioRepository.remover(db, Number(id))
}

import { RETENTION_DAYS } from '../constants/politica.js'
import { addDays, nowBRT } from '../utils/time.js'
import * as agendamentoRepository from '../repositories/agendamentoRepository.js'

// Prazo de guarda (LGPD): remove nome e WhatsApp de agendamentos antigos,
// mantendo só o registro anônimo do atendimento.
export function aplicarPrazoDeGuarda(db) {
  const corte = addDays(nowBRT().date, -RETENTION_DAYS)
  return agendamentoRepository.anonimizarAntesDe(db, corte)
}

import { RETENTION_DAYS } from '../constants/politica.js'
import { addDays, nowBRT } from '../utils/time.js'
import * as agendamentoRepository from '../repositories/agendamentoRepository.js'
import { removerEvento } from './googleCalendarService.js'

// Cada evento removido é uma chamada ao Google; o Worker tem limite de chamadas por execução.
const LOTE = 20

// Prazo de guarda (LGPD): remove nome e WhatsApp de agendamentos antigos,
// mantendo só o registro anônimo do atendimento. Primeiro tira o evento da
// Google Agenda (que também tem nome e WhatsApp); só anonimiza no banco o que
// saiu de lá. Se o Google falhar, o registro fica para a próxima execução.
export async function aplicarPrazoDeGuarda(env) {
  const corte = addDays(nowBRT().date, -RETENTION_DAYS)
  const ids = await agendamentoRepository.idsParaAnonimizar(env.DB, corte, LOTE)
  const resultados = await Promise.allSettled(ids.map((id) => removerEvento(env, id)))
  await agendamentoRepository.anonimizarIds(
    env.DB,
    ids.filter((_, i) => resultados[i].status === 'fulfilled'),
  )

  const falhas = resultados.filter((r) => r.status === 'rejected').length
  if (falhas) throw new Error(`Retenção: ${falhas} evento(s) da Agenda não removidos; nova tentativa na próxima execução`)
}

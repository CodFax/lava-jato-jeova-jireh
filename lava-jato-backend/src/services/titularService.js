import * as agendamentoRepository from '../repositories/agendamentoRepository.js'
import { removerEvento } from './googleCalendarService.js'

// Direitos do titular (LGPD, art. 18): consultar, baixar e apagar os dados de um WhatsApp.

export function consultarDados(db, phone) {
  return agendamentoRepository.listarPorTelefone(db, phone)
}

// Apaga de vez (não só cancela). Retorna a tarefa que remove os eventos da Agenda.
export async function apagarDados(env, phone) {
  const ids = await agendamentoRepository.apagarPorTelefone(env.DB, phone)
  const removerDaAgenda = () => Promise.all(ids.map((id) => removerEvento(env, id)))
  return { apagados: ids.length, removerDaAgenda }
}

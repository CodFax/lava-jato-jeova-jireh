import * as agendamentoRepository from '../repositories/agendamentoRepository.js'
import { atualizarDadosDoCliente, removerEvento } from './googleCalendarService.js'
import { nowBRT } from '../utils/time.js'

// Direitos do titular (LGPD, art. 18): consultar, corrigir, baixar e apagar os dados de um WhatsApp.

export function consultarDados(db, phone) {
  return agendamentoRepository.listarPorTelefone(db, phone)
}

// Corrige nome e/ou WhatsApp em todos os registros. Retorna a tarefa que
// atualiza os eventos futuros na Agenda do dono.
export async function corrigirDados(env, { phone, name, newPhone }) {
  const corrigidos = await agendamentoRepository.corrigirPorTelefone(env.DB, phone, { name, newPhone })

  const atualizarAgenda = async () => {
    const hoje = nowBRT().date
    const futuros = (await agendamentoRepository.listarPorTelefone(env.DB, newPhone)).filter(
      (b) => b.status === 'confirmed' && b.date >= hoje,
    )
    await Promise.all(futuros.map((b) => atualizarDadosDoCliente(env, b)))
  }
  return { corrigidos, atualizarAgenda }
}

// Apaga de vez (não só cancela). Retorna a tarefa que remove os eventos da Agenda.
export async function apagarDados(env, phone) {
  const ids = await agendamentoRepository.apagarPorTelefone(env.DB, phone)
  const removerDaAgenda = () => Promise.all(ids.map((id) => removerEvento(env, id)))
  return { apagados: ids.length, removerDaAgenda }
}

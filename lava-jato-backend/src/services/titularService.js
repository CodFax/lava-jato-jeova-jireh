import { AppError } from '../utils/AppError.js'
import { logError } from '../utils/logger.js'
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

// Apaga de vez (não só cancela). Tira primeiro da Google Agenda e só depois apaga
// no banco, que é o único lugar que guarda os ids dos eventos: se o Google falhar,
// nada é apagado e o dono pode repetir o pedido.
export async function apagarDados(env, phone) {
  const ids = await agendamentoRepository.idsPorTelefone(env.DB, phone)
  try {
    await Promise.all(ids.map((id) => removerEvento(env, id)))
  } catch (error) {
    logError('titular:apagar', error)
    throw new AppError(503, 'Não foi possível apagar os dados da agenda agora. Tente de novo em alguns minutos.')
  }
  await agendamentoRepository.apagarIds(env.DB, ids)
  return ids.length
}

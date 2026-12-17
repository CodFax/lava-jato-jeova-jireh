import { AppError } from '../utils/AppError.js'
import { newId } from '../utils/crypto.js'
import { nowBRT, diffDays, formatDateBR } from '../utils/time.js'
import { POLICY_VERSION, MAX_OPEN_BOOKINGS_PER_PHONE } from '../constants/politica.js'
import * as agendamentoRepository from '../repositories/agendamentoRepository.js'
import * as servicoRepository from '../repositories/servicoRepository.js'
import * as configuracaoRepository from '../repositories/configuracaoRepository.js'
import { calcularDisponibilidade } from './disponibilidadeService.js'
import { criarEvento, removerEvento } from './googleCalendarService.js'
import { avisarDono } from './emailService.js'
import { aplicarPrazoDeGuarda } from './retencaoService.js'

const HORARIO_TOMADO = 'Esse horário acabou de ser reservado. Escolha outro.'

/**
 * Cria um agendamento. Retorna { booking, tarefasPosteriores } — as tarefas
 * (Agenda do Google, e-mail, retenção) rodam depois de responder ao cliente.
 */
export async function criarAgendamento(env, dados) {
  const db = env.DB
  const servico = await servicoRepository.buscarAtivo(db, dados.serviceId)
  if (!servico) throw new AppError(400, 'Serviço indisponível.')

  const now = nowBRT()
  const regras = await configuracaoRepository.getRegras(db)

  const emAberto = await agendamentoRepository.contarFuturosPorTelefone(db, dados.phone, now.date)
  if (emAberto >= MAX_OPEN_BOOKINGS_PER_PHONE)
    throw new AppError(429, 'Esse WhatsApp já tem agendamentos em aberto. Fale com a gente pelo WhatsApp.')

  const { days } = await calcularDisponibilidade(db, dados.date, 1, now)
  const slot = days[0].slots.find((s) => s.time === dados.time)
  if (!slot || diffDays(now.date, dados.date) > regras.max_days) throw new AppError(409, 'Esse horário não existe.')
  if (!slot.free) throw new AppError(409, HORARIO_TOMADO)

  const booking = { id: newId(), date: dados.date, time: dados.time, name: dados.name, phone: dados.phone }

  // Tenta cada vaga do horário. O índice único do banco garante que, mesmo com
  // cliques simultâneos, duas pessoas nunca ficam com a mesma vaga.
  let salvo = false
  for (let slotNo = 1; slotNo <= regras.capacity && !salvo; slotNo++) {
    try {
      await agendamentoRepository.inserir(db, {
        ...booking,
        serviceId: servico.id,
        slotNo,
        consentAt: new Date().toISOString(),
        consentVersion: POLICY_VERSION,
      })
      salvo = true
    } catch (error) {
      if (!String(error.message).includes('UNIQUE')) throw error
    }
  }
  if (!salvo) throw new AppError(409, HORARIO_TOMADO)

  const tarefasPosteriores = async () => {
    await aplicarPrazoDeGuarda(db)
    await criarEvento(env, booking, servico)
    await avisarDono(
      env,
      `Novo agendamento: ${servico.name} — ${formatDateBR(booking.date)} ${booking.time}`,
      `${booking.name} agendou ${servico.name} para ${formatDateBR(booking.date)} às ${booking.time}.\nWhatsApp: ${booking.phone}`,
    )
  }

  return {
    booking: {
      id: booking.id,
      date: booking.date,
      time: booking.time,
      name: booking.name,
      service: { id: servico.id, name: servico.name, price_cents: servico.price_cents, duration_min: servico.duration_min },
    },
    tarefasPosteriores,
  }
}

export function listarFuturos(db) {
  return agendamentoRepository.listarConfirmadosAPartirDe(db, nowBRT().date)
}

// Cancelar libera a vaga: o status deixa de ser "confirmed" e o índice único deixa de valer.
export async function cancelarAgendamento(env, id) {
  const cancelado = await agendamentoRepository.cancelar(env.DB, String(id))
  if (!cancelado) throw new AppError(404, 'Agendamento não encontrado.')
  return () => removerEvento(env, String(id))
}

import { AppError } from '../utils/AppError.js'
import { MAX_BOOKING_ATTEMPTS_PER_IP_PER_DAY } from '../constants/politica.js'
import { identificarIp } from './limiteTentativasService.js'
import * as tentativaAgendamentoRepository from '../repositories/tentativaAgendamentoRepository.js'

const UM_DIA_SEGUNDOS = 86_400

const agora = () => Math.floor(Date.now() / 1000)

// O limite por WhatsApp sozinho não segura um robô (ele inventa números).
// Este conta por conexão: registra a tentativa ANTES de contar, para que pedidos
// simultâneos não passem todos juntos pela mesma checagem.
export async function verificarLimiteDeAgendamento(env, ip) {
  const db = env.DB
  const ipHash = await identificarIp(env, ip)
  const desde = agora() - UM_DIA_SEGUNDOS

  await tentativaAgendamentoRepository.apagarAntesDe(db, desde)
  await tentativaAgendamentoRepository.registrar(db, ipHash, agora())
  if ((await tentativaAgendamentoRepository.contarDesde(db, desde, ipHash)) > MAX_BOOKING_ATTEMPTS_PER_IP_PER_DAY)
    throw new AppError(429, 'Muitos agendamentos a partir desta conexão hoje. Fale com a gente pelo WhatsApp.')
}

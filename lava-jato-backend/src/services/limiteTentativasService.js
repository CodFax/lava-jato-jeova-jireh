import { getSessionSecret } from '../config/env.js'
import { hmacSha256 } from '../utils/crypto.js'
import * as tentativaLoginRepository from '../repositories/tentativaLoginRepository.js'

// Limite de tentativas de login com falha. Guarda só um HMAC do IP (não o IP), por até 1 dia.
const JANELA_SEGUNDOS = 15 * 60
const MAX_POR_IP = 5
const MAX_GERAL = 30 // freia ataque distribuído (muitos IPs)

const agora = () => Math.floor(Date.now() / 1000)

export async function identificarIp(env, ip) {
  return (await hmacSha256(getSessionSecret(env), `ip:${ip || 'desconhecido'}`)).slice(0, 24)
}

export async function estaBloqueado(db, ipHash) {
  await tentativaLoginRepository.apagarAntesDe(db, agora() - 86_400)
  const desde = agora() - JANELA_SEGUNDOS
  const [doIp, geral] = await Promise.all([
    tentativaLoginRepository.contarDesde(db, desde, ipHash),
    tentativaLoginRepository.contarDesde(db, desde),
  ])
  return doIp >= MAX_POR_IP || geral >= MAX_GERAL
}

export const registrarFalha = (db, ipHash) => tentativaLoginRepository.registrar(db, ipHash, agora())

export const limparFalhas = (db, ipHash) => tentativaLoginRepository.limpar(db, ipHash)

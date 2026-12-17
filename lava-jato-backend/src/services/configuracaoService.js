import * as configuracaoRepository from '../repositories/configuracaoRepository.js'
import * as servicoRepository from '../repositories/servicoRepository.js'

export async function obterConfiguracoes(db) {
  const [settings, hours, services] = await Promise.all([
    configuracaoRepository.getRegras(db),
    configuracaoRepository.getHorarios(db),
    servicoRepository.listarTodos(db),
  ])
  return { settings, hours, services }
}

// Salva tudo numa transação (batch): ou grava tudo, ou nada.
export async function salvarConfiguracoes(db, { regras, horarios, servicos }) {
  await db.batch([
    ...Object.entries(regras).map(([key, value]) => configuracaoRepository.upsertRegraStatement(db, key, value)),
    ...horarios.map((horario) => configuracaoRepository.updateHorarioStatement(db, horario)),
    ...servicos.map((servico, i) => servicoRepository.updateServicoStatement(db, servico, i + 1)),
  ])
}

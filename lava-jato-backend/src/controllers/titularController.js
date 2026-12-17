import { lerCorpoJson } from '../utils/request.js'
import { runInBackground } from '../utils/backgroundTask.js'
import { validarTelefone } from '../validators/agendamentoValidator.js'
import { validarCorrecao } from '../validators/titularValidator.js'
import { consultarDados, corrigirDados, apagarDados } from '../services/titularService.js'

// O telefone vai no corpo (POST), nunca na URL: dado pessoal não deve aparecer em
// logs de acesso, histórico do navegador nem cabeçalho Referer.

// POST /api/painel/titulares/consulta
export async function consultar(c) {
  const phone = validarTelefone((await lerCorpoJson(c)).phone)
  return c.json({ bookings: await consultarDados(c.env.DB, phone) })
}

// POST /api/painel/titulares/correcao
export async function corrigir(c) {
  const dados = validarCorrecao(await lerCorpoJson(c))
  const { corrigidos, atualizarAgenda } = await corrigirDados(c.env, dados)
  runInBackground(c, 'titular:corrigir', atualizarAgenda)
  return c.json({ ok: true, updated: corrigidos })
}

// POST /api/painel/titulares/exclusao
export async function apagar(c) {
  const phone = validarTelefone((await lerCorpoJson(c)).phone)
  const { apagados, removerDaAgenda } = await apagarDados(c.env, phone)
  runInBackground(c, 'titular:apagar', removerDaAgenda)
  return c.json({ ok: true, deleted: apagados })
}

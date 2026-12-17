import { lerCorpoJson } from '../utils/request.js'
import { validarConfiguracoes } from '../validators/configuracaoValidator.js'
import { obterConfiguracoes, salvarConfiguracoes } from '../services/configuracaoService.js'

// GET /api/painel/configuracoes
export async function obter(c) {
  return c.json(await obterConfiguracoes(c.env.DB))
}

// PUT /api/painel/configuracoes
export async function salvar(c) {
  await salvarConfiguracoes(c.env.DB, validarConfiguracoes(await lerCorpoJson(c)))
  return c.json({ ok: true })
}

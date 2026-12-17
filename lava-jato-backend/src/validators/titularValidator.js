import { AppError } from '../utils/AppError.js'
import { validarNome, validarTelefone } from './agendamentoValidator.js'

// Valida o corpo de POST /api/painel/titulares/correcao.
// { phone: WhatsApp atual, name?: nome correto, newPhone?: WhatsApp correto }
export function validarCorrecao(body) {
  if (!body || typeof body !== 'object') throw new AppError(400, 'Requisição inválida.')

  const phone = validarTelefone(body.phone)
  const name = body.name ? validarNome(body.name) : null
  const newPhone = body.newPhone ? validarTelefone(body.newPhone) : phone

  if (!name && newPhone === phone) throw new AppError(400, 'Informe o nome ou o WhatsApp correto.')
  return { phone, name, newPhone }
}

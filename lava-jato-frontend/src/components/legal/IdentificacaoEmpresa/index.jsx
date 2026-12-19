import { NEGOCIO } from '../../../constants/negocio'
import { linkWhatsApp } from '../../../utils/whatsapp'

// Quem é o responsável pelo site e pelos dados (exigência do CDC e da LGPD).
export default function IdentificacaoEmpresa() {
  return (
    <ul>
      <li><b>{NEGOCIO.nome}</b></li>
      <li>Responsável: {NEGOCIO.responsavel} ({NEGOCIO.documento})</li>
      <li>Endereço: {NEGOCIO.endereco}, {NEGOCIO.cidade}</li>
      <li>E-mail: <a href={`mailto:${NEGOCIO.email}`}>{NEGOCIO.email}</a></li>
      <li>
        WhatsApp: <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer">{NEGOCIO.whatsappExibicao}</a>
      </li>
    </ul>
  )
}

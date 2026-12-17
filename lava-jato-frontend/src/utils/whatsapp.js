import { NEGOCIO } from '../constants/negocio'

// Link wa.me com mensagem pronta. A pessoa ainda precisa tocar em "enviar" no WhatsApp.
export function linkWhatsApp(mensagem, numero = NEGOCIO.whatsappDigitos) {
  return `https://wa.me/${numero}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ''}`
}

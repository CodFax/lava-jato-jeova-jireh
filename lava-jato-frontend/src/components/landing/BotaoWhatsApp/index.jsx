import { MENSAGEM_WHATSAPP_PADRAO } from '../../../constants/negocio'
import { useSecaoVisivel } from '../../../hooks/useSecaoVisivel'
import { linkWhatsApp } from '../../../utils/whatsapp'
import { Fab } from './styles'

// antes (Neon Noturno): "Botão flutuante, sempre visível no canto da tela."
// Botão flutuante no canto da tela. Some na seção "Onde estamos", que já tem botão de
// WhatsApp, para não cobrir o endereço no celular.
export default function BotaoWhatsApp() {
  const oculto = useSecaoVisivel('onde')

  return (
    // antes (Neon Noturno):
    // <Fab href={linkWhatsApp(MENSAGEM_WHATSAPP_PADRAO)} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp">
    <Fab
      href={linkWhatsApp(MENSAGEM_WHATSAPP_PADRAO)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      $oculto={oculto}
      aria-hidden={oculto || undefined}
      tabIndex={oculto ? -1 : undefined}
    >
      <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.38A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 1 1-4.2 15.03l-.3-.18-3.1.81.83-3.03-.2-.31A8.1 8.1 0 0 1 12.04 3.8zm-3.2 3.9c-.17 0-.45.06-.68.32-.24.26-.9.88-.9 2.15s.92 2.5 1.05 2.67c.13.17 1.8 2.88 4.45 3.92 2.2.87 2.65.7 3.12.65.48-.04 1.55-.63 1.77-1.24.22-.6.22-1.13.15-1.24-.06-.1-.24-.17-.5-.3-.27-.13-1.55-.77-1.8-.86-.24-.09-.42-.13-.6.13-.17.27-.68.86-.83 1.04-.15.17-.3.2-.56.07-.27-.13-1.12-.41-2.13-1.31-.79-.7-1.32-1.57-1.47-1.83-.15-.27-.02-.4.12-.54.12-.12.27-.3.4-.46.13-.15.17-.27.27-.44.09-.18.04-.33-.02-.46-.07-.13-.6-1.43-.82-1.95-.2-.5-.42-.43-.6-.44z" />
      </svg>
    </Fab>
  )
}

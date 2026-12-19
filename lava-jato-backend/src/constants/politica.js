// Versão da Política de Privacidade / Termos de Uso aceitos no agendamento.
// Ao mudar o texto dessas páginas, atualize aqui E em
// lava-jato-frontend/src/constants/negocio.js (os dois precisam ser iguais).
export const POLICY_VERSION = '2026-12-18'

// Prazo de guarda (LGPD): após esse número de dias da data do agendamento,
// nome e WhatsApp são apagados e fica só o registro anônimo do atendimento.
export const RETENTION_DAYS = 180

// Limites de segurança
export const MAX_BODY_BYTES = 16 * 1024
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 12
export const MAX_OPEN_BOOKINGS_PER_PHONE = 3
// Conta tentativas que passaram na validação, inclusive as que deram "horário ocupado".
export const MAX_BOOKING_ATTEMPTS_PER_IP_PER_DAY = 6

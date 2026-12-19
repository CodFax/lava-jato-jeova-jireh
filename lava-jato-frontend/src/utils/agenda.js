import { NEGOCIO } from '../constants/negocio'
import { formatarPreco } from './formatters'

const FUSO = 'America/Sao_Paulo'
const DURACAO_PADRAO_MIN = 60
const doisDigitos = (n) => String(n).padStart(2, '0')

// Início e fim no formato das agendas (20261229T160000), no horário de Brasília.
function inicioEFim({ date, time, service }) {
  const dia = date.replace(/-/g, '')
  const [h, m] = time.split(':').map(Number)
  const fimMin = Math.min(h * 60 + m + (service.duration_min || DURACAO_PADRAO_MIN), 23 * 60 + 59)
  return {
    inicio: `${dia}T${doisDigitos(h)}${doisDigitos(m)}00`,
    fim: `${dia}T${doisDigitos(Math.floor(fimMin / 60))}${doisDigitos(fimMin % 60)}00`,
  }
}

const titulo = ({ service }) => `${service.name} – ${NEGOCIO.nome}`
const local = `${NEGOCIO.endereco}, ${NEGOCIO.cidade}`

// Texto no .ics (RFC 5545): barra, ponto e vírgula, vírgula e quebra de linha precisam
// de escape; senão um nome de serviço com quebra de linha criaria campos novos no arquivo.
const textoIcs = (s) => String(s).replace(/[\\;,]/g, '\\$&').replace(/\r\n|\r|\n/g, '\\n')

/**
 * Abre o Google Agenda do cliente com o evento já preenchido; ele só toca em "Salvar".
 * Nome e WhatsApp do cliente ficam de fora de propósito: dado pessoal não vai na URL
 * (o link passa pelo histórico do navegador e pelo Google).
 */
export function linkGoogleAgenda(agendamento) {
  const { inicio, fim } = inicioEFim(agendamento)
  const parametros = new URLSearchParams({
    action: 'TEMPLATE',
    text: titulo(agendamento),
    dates: `${inicio}/${fim}`,
    ctz: FUSO,
    location: local,
    details: [
      `${agendamento.service.name} · ${formatarPreco(agendamento.service.price_cents)}`,
      'Agendado pelo site.',
      `Para remarcar ou tirar dúvidas: WhatsApp ${NEGOCIO.whatsappExibicao}.`,
    ].join('\n'),
  })
  return `https://calendar.google.com/calendar/render?${parametros}`
}

// Arquivo .ics para quem não usa o Google Agenda (iPhone, Outlook): abre no app de agenda do aparelho.
export function linkArquivoAgenda(agendamento) {
  const { inicio, fim } = inicioEFim(agendamento)
  const linhas = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Lava Jato Jeova Jireh//PT',
    'BEGIN:VEVENT',
    `UID:${agendamento.date}-${agendamento.time}@lavajatojeovajireh`,
    `DTSTAMP:${inicio.slice(0, 8)}T000000Z`,
    `DTSTART;TZID=${FUSO}:${inicio}`,
    `DTEND;TZID=${FUSO}:${fim}`,
    `SUMMARY:${textoIcs(titulo(agendamento))}`,
    `LOCATION:${textoIcs(local)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(linhas.join('\r\n'))}`
}

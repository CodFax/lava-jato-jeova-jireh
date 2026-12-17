import { NEGOCIO } from '../constants/negocio'

const doisDigitos = (n) => String(n).padStart(2, '0')

// Gera um arquivo .ics (abre em qualquer app de agenda) para o cliente salvar o horário.
export function linkArquivoAgenda({ date, time, service }) {
  const dia = date.replace(/-/g, '')
  const [h, m] = time.split(':').map(Number)
  const fimMin = Math.min(h * 60 + m + 60, 23 * 60 + 59)
  const inicio = `${dia}T${doisDigitos(h)}${doisDigitos(m)}00`
  const fim = `${dia}T${doisDigitos(Math.floor(fimMin / 60))}${doisDigitos(fimMin % 60)}00`

  const linhas = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Lava Jato Jeova Jireh//PT',
    'BEGIN:VEVENT',
    `UID:${date}-${time}@lavajatojeovajireh`,
    `DTSTAMP:${dia}T000000Z`,
    `DTSTART;TZID=America/Sao_Paulo:${inicio}`,
    `DTEND;TZID=America/Sao_Paulo:${fim}`,
    `SUMMARY:${service.name} - ${NEGOCIO.nome}`,
    `LOCATION:${NEGOCIO.endereco}\\, ${NEGOCIO.cidade}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(linhas.join('\r\n'))}`
}

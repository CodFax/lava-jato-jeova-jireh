// Juiz de Fora usa America/Sao_Paulo (UTC-3, sem horário de verão desde 2019).
const BRT_OFFSET_MS = -3 * 3600 * 1000

export function nowBRT(nowMs = Date.now()) {
  const d = new Date(nowMs + BRT_OFFSET_MS)
  return {
    date: d.toISOString().slice(0, 10),
    minutes: d.getUTCHours() * 60 + d.getUTCMinutes(),
  }
}

export function addDays(date, n) {
  const d = new Date(`${date}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

export function diffDays(from, to) {
  return (Date.parse(to) - Date.parse(from)) / 86_400_000
}

export function weekdayOf(date) {
  return new Date(`${date}T00:00:00Z`).getUTCDay()
}

export function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

export function fromMinutes(min) {
  return `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`
}

export const formatDateBR = (date) => date.split('-').reverse().join('/')

// Só datas que existem no calendário: '2027-02-30' viraria 2027-03-02 e criaria um
// "apelido" da data real, fora das contagens de vaga e do limite por WhatsApp.
export const isDate = (s) => {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false
  const d = new Date(`${s}T00:00:00Z`)
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s
}

export const isTime = (s) => typeof s === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(s)

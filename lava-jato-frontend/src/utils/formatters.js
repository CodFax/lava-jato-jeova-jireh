export const formatarPreco = (centavos) =>
  (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 })

// Datas chegam como 'YYYY-MM-DD'; meio-dia UTC evita virar o dia por fuso.
const paraData = (date) => new Date(`${date}T12:00:00Z`)

export const formatarDiaCurto = (date) =>
  new Intl.DateTimeFormat('pt-BR', { weekday: 'short', day: '2-digit', month: 'short', timeZone: 'UTC' })
    .format(paraData(date))
    .replace('.', '')

// "Quinta-feira, 17 de dezembro" (só a primeira letra em maiúscula, como no português).
export function formatarDiaLongo(date) {
  const texto = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(
    paraData(date),
  )
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}

// "Lavagem de carro" → "Carro" (rótulos curtos, como os preços do topo do site).
export const nomeCurtoServico = (servico) =>
  servico.name.replace(/^Lavagem de /i, '').replace(/^./, (c) => c.toUpperCase())

export const formatarDataBR = (date) => date.split('-').reverse().join('/')

export function mascararTelefone(valor) {
  const d = valor.replace(/\D/g, '').slice(0, 11)
  if (d.length <= 2) return d
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export const apenasDigitos = (valor) => String(valor || '').replace(/\D/g, '')

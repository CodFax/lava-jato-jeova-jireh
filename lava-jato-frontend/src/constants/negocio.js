// Dados públicos do negócio (vieram do briefing, informados pelo cliente).
// Nada aqui é segredo: tudo isso aparece no site.
export const NEGOCIO = {
  nome: 'Lava Jato Jeová Jireh',
  whatsappDigitos: '5532999583180',
  whatsappExibicao: '(32) 99958-3180',
  endereco: 'Rua Ubá, 123 – Bairro Democrata',
  cidade: 'Juiz de Fora – MG',
  email: 'joaopaulode5266@gmail.com',
  responsavel: 'João Paulo de Oliveira',
  documento: 'CPF 045.299.256-76',
  // PENDENTE: preencha com a URL do Instagram do lava jato quando o cliente informar. Vazio = botão oculto.
  instagramUrl: '',
}

// Texto para os visitantes. Os horários que valem para o agendamento ficam no painel
// (aba "Horários e serviços"): se o dono mudar lá, atualize aqui também.
export const HORARIOS_DE_ATENDIMENTO = [
  { dias: 'Segunda a sexta', horas: '05:00 às 17:00 (pausa das 10:00 às 10:15)' },
  { dias: 'Sábado', horas: '06:00 às 15:15 (pausa das 10:00 às 10:15)' },
  { dias: 'Domingo', horas: 'só emergência, combinando pelo WhatsApp' },
]

export const FORMAS_DE_PAGAMENTO = 'cartão, dinheiro ou Pix'

// Cancelamento sem custo até 2 horas antes; depois disso, taxa de R$ 15,00.
export const CANCELAMENTO = { antecedenciaHoras: 2, taxaCentavos: 1500 }

// Precisa ser igual a lava-jato-backend/src/constants/politica.js.
export const POLICY_VERSION = '2026-12-18'
export const RETENTION_DAYS = 180

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${NEGOCIO.endereco}, ${NEGOCIO.cidade}`,
)}`

// Usado só se a API estiver fora do ar (preços informados pelo cliente em 18/12/2026).
export const SERVICOS_PADRAO = [
  { id: 'carro', name: 'Lavagem de carro', price_cents: 5000, duration_min: 60 },
  { id: 'moto', name: 'Lavagem de moto', price_cents: 4000, duration_min: 30 },
]

export const MENSAGEM_WHATSAPP_PADRAO = 'Olá! Vim pelo site do Lava Jato Jeová Jireh.'

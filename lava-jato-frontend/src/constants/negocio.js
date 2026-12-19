// Dados públicos do negócio (vieram do briefing, informados pelo cliente).
// Nada aqui é segredo: tudo isso aparece no site.
export const NEGOCIO = {
  nome: 'Lava Jato Jeová Jireh',
  whatsappDigitos: '5532999583180',
  whatsappExibicao: '(32) 99958-3180',
  endereco: 'Rua Ubá, 123 – Bairro Democrata',
  cidade: 'Juiz de Fora – MG',
  email: 'joaopaulode5266@gmail.com',
  // PENDENTE (bloqueia a publicação): CNPJ ou CPF do responsável, exigido no rodapé.
  documento: '',
  // PENDENTE: o briefing traz "@joaopaulo", que parece ser o perfil pessoal do dono.
  // Preencha com a URL do Instagram do lava jato quando o cliente confirmar. Vazio = botão oculto.
  instagramUrl: '',
}

// Precisa ser igual a lava-jato-backend/src/constants/politica.js.
export const POLICY_VERSION = '2026-12-18'
export const RETENTION_DAYS = 180

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${NEGOCIO.endereco}, ${NEGOCIO.cidade}`,
)}`

// Usado só se a API estiver fora do ar (preços do briefing).
export const SERVICOS_PADRAO = [
  { id: 'carro', name: 'Lavagem de carro', price_cents: 7000, duration_min: 60 },
  { id: 'moto', name: 'Lavagem de moto', price_cents: 4000, duration_min: 30 },
]

export const MENSAGEM_WHATSAPP_PADRAO = 'Olá! Vim pelo site do Lava Jato Jeová Jireh.'

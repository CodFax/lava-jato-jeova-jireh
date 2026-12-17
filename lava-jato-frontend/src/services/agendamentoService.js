import { apiRequest } from './apiClient'

// Rotas públicas usadas pelo site.
export const listarServicos = () => apiRequest('/servicos')

export const consultarDisponibilidade = () => apiRequest('/disponibilidade')

export const criarAgendamento = (dados) => apiRequest('/agendamentos', { method: 'POST', body: dados })

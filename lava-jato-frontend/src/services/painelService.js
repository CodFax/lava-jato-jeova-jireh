import { apiRequest } from './apiClient'

// Rotas do painel do dono. Todas exigem sessão (o back-end valida em cada requisição).

// Login é um redirecionamento para o Google, não uma chamada fetch.
export const URL_LOGIN_GOOGLE = '/api/auth/login'

export const sair = () => apiRequest('/auth/logout', { method: 'POST', body: {} })
export const obterSessao = () => apiRequest('/painel/sessao')

export const listarAgendamentos = () => apiRequest('/painel/agendamentos')
export const cancelarAgendamento = (id) =>
  apiRequest(`/painel/agendamentos/${encodeURIComponent(id)}`, { method: 'DELETE' })

export const obterConfiguracoes = () => apiRequest('/painel/configuracoes')
export const salvarConfiguracoes = (dados) => apiRequest('/painel/configuracoes', { method: 'PUT', body: dados })

export const listarBloqueios = () => apiRequest('/painel/bloqueios')
export const criarBloqueio = (dados) => apiRequest('/painel/bloqueios', { method: 'POST', body: dados })
export const removerBloqueio = (id) => apiRequest(`/painel/bloqueios/${encodeURIComponent(id)}`, { method: 'DELETE' })

// Telefone vai no corpo (POST), nunca na URL.
export const consultarTitular = (phone) => apiRequest('/painel/titulares/consulta', { method: 'POST', body: { phone } })
export const corrigirTitular = ({ phone, name, newPhone }) =>
  apiRequest('/painel/titulares/correcao', { method: 'POST', body: { phone, name, newPhone } })
export const apagarTitular = (phone) => apiRequest('/painel/titulares/exclusao', { method: 'POST', body: { phone } })

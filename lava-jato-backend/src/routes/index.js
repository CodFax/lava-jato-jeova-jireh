import publicoRoutes from './publicoRoutes.js'
import authRoutes from './authRoutes.js'
import painelRoutes from './painelRoutes.js'

// Mapa completo da API:
//   /api/servicos, /api/disponibilidade, /api/agendamentos   → público
//   /api/auth/login | callback | logout                      → login com Google
//   /api/painel/*                                            → painel do dono (protegido)
export function registrarRotas(app) {
  app.route('/api/auth', authRoutes)
  app.route('/api/painel', painelRoutes)
  app.route('/api', publicoRoutes)
}

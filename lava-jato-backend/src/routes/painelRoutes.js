import { Hono } from 'hono'
import { requireAdmin } from '../middlewares/requireAdmin.js'
import { jsonOnly } from '../middlewares/jsonOnly.js'
import * as authController from '../controllers/authController.js'
import * as agendamentoController from '../controllers/agendamentoController.js'
import * as configuracaoController from '../controllers/configuracaoController.js'
import * as bloqueioController from '../controllers/bloqueioController.js'
import * as titularController from '../controllers/titularController.js'

// Rotas do painel do dono. TODAS passam por requireAdmin (sessão + permissão).
const painelRoutes = new Hono()

painelRoutes.use('*', requireAdmin, jsonOnly)

painelRoutes.get('/sessao', authController.sessao)

painelRoutes.get('/agendamentos', agendamentoController.listar)
painelRoutes.delete('/agendamentos/:id', agendamentoController.cancelar)

painelRoutes.get('/configuracoes', configuracaoController.obter)
painelRoutes.put('/configuracoes', configuracaoController.salvar)

painelRoutes.get('/bloqueios', bloqueioController.listar)
painelRoutes.post('/bloqueios', bloqueioController.criar)
painelRoutes.delete('/bloqueios/:id', bloqueioController.remover)

painelRoutes.post('/titulares/consulta', titularController.consultar)
painelRoutes.post('/titulares/correcao', titularController.corrigir)
painelRoutes.post('/titulares/exclusao', titularController.apagar)

export default painelRoutes

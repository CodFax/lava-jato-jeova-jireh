import { Hono } from 'hono'
import { jsonOnly } from '../middlewares/jsonOnly.js'
import * as servicoController from '../controllers/servicoController.js'
import * as disponibilidadeController from '../controllers/disponibilidadeController.js'
import * as agendamentoController from '../controllers/agendamentoController.js'

// Rotas abertas ao público (site).
const publicoRoutes = new Hono()

publicoRoutes.use('*', jsonOnly)
publicoRoutes.get('/servicos', servicoController.listar)
publicoRoutes.get('/disponibilidade', disponibilidadeController.consultar)
publicoRoutes.post('/agendamentos', agendamentoController.criar)

export default publicoRoutes

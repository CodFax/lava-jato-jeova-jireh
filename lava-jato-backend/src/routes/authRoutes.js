import { Hono } from 'hono'
import * as authController from '../controllers/authController.js'

// Login do painel com Google (abertas: é por aqui que a pessoa entra).
const authRoutes = new Hono()

authRoutes.get('/login', authController.login)
authRoutes.get('/callback', authController.callback)
authRoutes.post('/logout', authController.logout)

export default authRoutes

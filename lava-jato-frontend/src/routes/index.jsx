import { createBrowserRouter } from 'react-router'
import Landing from '../pages/Landing'

// A home carrega junto; as outras páginas só quando abertas (bundle menor).
const sobDemanda = (importar) => async () => ({ Component: (await importar()).default })

export const router = createBrowserRouter([
  { path: '/', element: <Landing /> },
  { path: '/privacidade', lazy: sobDemanda(() => import('../pages/Privacidade')) },
  { path: '/termos', lazy: sobDemanda(() => import('../pages/Termos')) },
  { path: '/painel', lazy: sobDemanda(() => import('../pages/Painel')) },
  { path: '*', element: <Landing /> },
])

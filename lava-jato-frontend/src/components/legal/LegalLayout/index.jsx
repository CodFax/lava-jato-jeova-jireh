import { useEffect } from 'react'
import { Link } from 'react-router'
import { useDocumentTitle } from '../../../hooks/useDocumentTitle'
import { POLICY_VERSION } from '../../../constants/negocio'
// antes (Neon Noturno): import { Page } from './styles'
import { Topo, Page } from './styles'

// Moldura comum das páginas de Política de Privacidade e Termos de Uso.
export default function LegalLayout({ titulo, children }) {
  useDocumentTitle(titulo)
  // antes: useEffect(() => window.scrollTo(0, 0), [])
  // Corrigido: no Chrome atual, scrollTo devolve uma Promise; o React tentava usá-la como
  // função de limpeza e a página quebrava ("destroy is not a function"). Com chaves, não devolve nada.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Topo>
        <Link className="marca" to="/" viewTransition>
          Jeová <b>Jireh</b>
        </Link>
      </Topo>
      <Page>
        {/* antes (Neon Noturno): <Link className="back" to="/">← Voltar para o site</Link> */}
        <Link className="back" to="/" viewTransition>← Voltar para o site</Link>
        <h1>{titulo}</h1>
        <p className="meta">Versão {POLICY_VERSION}</p>
        {children}
      </Page>
    </>
  )
}

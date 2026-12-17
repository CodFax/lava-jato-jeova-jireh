import { useEffect } from 'react'
import { Link } from 'react-router'
import { useDocumentTitle } from '../../../hooks/useDocumentTitle'
import { POLICY_VERSION } from '../../../constants/negocio'
import { Page } from './styles'

// Moldura comum das páginas de Política de Privacidade e Termos de Uso.
export default function LegalLayout({ titulo, children }) {
  useDocumentTitle(titulo)
  useEffect(() => window.scrollTo(0, 0), [])

  return (
    <Page>
      <Link className="back" to="/">← Voltar para o site</Link>
      <h1>{titulo}</h1>
      <p className="meta">Versão {POLICY_VERSION}</p>
      {children}
    </Page>
  )
}

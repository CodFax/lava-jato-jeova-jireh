import { useEffect } from 'react'
import { Link } from 'react-router'
import { useDocumentTitle } from '../../../hooks/useDocumentTitle'
import { POLICY_VERSION } from '../../../constants/negocio'
import { Topo, Page } from './styles'

// Moldura comum das páginas de Política de Privacidade e Termos de Uso.
export default function LegalLayout({ titulo, children }) {
  useDocumentTitle(titulo)
  // Com chaves de propósito: no Chrome atual, scrollTo devolve uma Promise, e o React
  // a trataria como função de limpeza ("destroy is not a function").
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
        <Link className="back" to="/" viewTransition>← Voltar para o site</Link>
        <h1>{titulo}</h1>
        <p className="meta">Versão {POLICY_VERSION}</p>
        {children}
      </Page>
    </>
  )
}

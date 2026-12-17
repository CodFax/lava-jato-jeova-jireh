import { useEffect } from 'react'
import { NEGOCIO } from '../constants/negocio'

export function useDocumentTitle(titulo) {
  useEffect(() => {
    const anterior = document.title
    document.title = titulo ? `${titulo} · ${NEGOCIO.nome}` : anterior
    return () => {
      document.title = anterior
    }
  }, [titulo])
}

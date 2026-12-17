import { useEffect, useState } from 'react'
import { listarServicos } from '../services/agendamentoService'
import { SERVICOS_PADRAO } from '../constants/negocio'

// Serviços e preços vindos do painel. Enquanto carrega (ou se a API falhar),
// mostra os preços do briefing para a página nunca ficar vazia.
export function useServicos() {
  const [servicos, setServicos] = useState(SERVICOS_PADRAO)

  useEffect(() => {
    let ativo = true
    listarServicos()
      .then((r) => ativo && r.services?.length && setServicos(r.services))
      .catch(() => {})
    return () => {
      ativo = false
    }
  }, [])

  return servicos
}

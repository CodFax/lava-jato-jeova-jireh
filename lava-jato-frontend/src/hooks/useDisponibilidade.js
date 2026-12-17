import { useCallback, useEffect, useState } from 'react'
import { consultarDisponibilidade } from '../services/agendamentoService'

const ATUALIZAR_A_CADA_MS = 30_000

// Dias e horários livres. Atualiza a cada 30 s (com a aba visível) para mostrar
// reservas feitas por outras pessoas enquanto o cliente escolhe.
export function useDisponibilidade() {
  const [disponibilidade, setDisponibilidade] = useState(null)
  const [erro, setErro] = useState(false)
  const [versao, setVersao] = useState(0)

  useEffect(() => {
    let ativo = true
    const buscar = () =>
      consultarDisponibilidade()
        .then((dados) => {
          if (!ativo) return
          setDisponibilidade(dados)
          setErro(false)
        })
        .catch(() => ativo && setErro(true))

    buscar()
    const id = setInterval(() => !document.hidden && buscar(), ATUALIZAR_A_CADA_MS)
    return () => {
      ativo = false
      clearInterval(id)
    }
  }, [versao])

  // Força uma nova consulta (ex.: depois de um 409 "horário acabou de ser reservado").
  const recarregar = useCallback(() => setVersao((v) => v + 1), [])

  return { dias: disponibilidade?.days || [], carregado: Boolean(disponibilidade), erro, recarregar }
}

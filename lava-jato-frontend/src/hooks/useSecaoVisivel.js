import { useEffect, useState } from 'react'

/**
 * Diz se a seção com este `id` está (pelo menos 25%) visível na tela.
 * Ex.: esconder o botão flutuante do WhatsApp onde a página já mostra um botão de WhatsApp.
 */
export function useSecaoVisivel(id) {
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const secao = document.getElementById(id)
    if (!secao) return undefined
    const observador = new IntersectionObserver(([entrada]) => setVisivel(entrada.isIntersecting), { threshold: 0.25 })
    observador.observe(secao)
    return () => observador.disconnect()
  }, [id])

  return visivel
}

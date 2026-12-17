import { useCallback, useEffect, useRef, useState } from 'react'

const RAIO_PINCEL = 0.06 // fração da largura da foto
export const LIMITE_CONCLUSAO = 0.6 // com 60% limpo, o resto sai sozinho
const INTERVALO_MEDICAO_MS = 250
const PASSO_AMOSTRA = 8 // mede 1 a cada 8 pixels: rápido e preciso o bastante

/**
 * "Raspadinha" do carro: desenha a foto suja num <canvas> e apaga onde o dedo/mouse passa,
 * revelando a foto limpa que fica embaixo (no HTML, fora do canvas).
 * Funciona com toque, mouse e caneta (Pointer Events).
 */
export function useLimparComDedo(urlFotoSuja) {
  const canvasRef = useRef(null)
  const [progresso, setProgresso] = useState(0)
  const [interagiu, setInteragiu] = useState(false)
  // true quando a sujeira já está desenhada no canvas (até lá, a página mostra a foto suja comum)
  const [pronto, setPronto] = useState(false)
  const [rodada, setRodada] = useState(0) // muda para redesenhar a sujeira ("sujar de novo")

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    const foto = new Image()
    let ativo = true
    let pixelsSujosNoInicio = 0
    let desenhando = false
    let ultimoPonto = null
    let ultimaMedicao = 0

    const contarPixelsSujos = () => {
      const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
      let total = 0
      for (let i = 3; i < data.length; i += 4 * PASSO_AMOSTRA) if (data[i] > 128) total += 1
      return total
    }

    const medir = (forcar) => {
      const agora = performance.now()
      if (!pixelsSujosNoInicio || (!forcar && agora - ultimaMedicao < INTERVALO_MEDICAO_MS)) return
      ultimaMedicao = agora
      setProgresso(1 - contarPixelsSujos() / pixelsSujosNoInicio)
    }

    // Converte a posição do dedo na tela para pixels da foto.
    const pontoNaFoto = (evento) => {
      const caixa = canvas.getBoundingClientRect()
      return {
        x: ((evento.clientX - caixa.left) * canvas.width) / caixa.width,
        y: ((evento.clientY - caixa.top) * canvas.height) / caixa.height,
      }
    }

    const apagar = (de, ate) => {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.lineWidth = canvas.width * RAIO_PINCEL * 2
      ctx.beginPath()
      ctx.moveTo(de.x, de.y)
      ctx.lineTo(ate.x, ate.y)
      ctx.stroke()
    }

    const aoTocar = (evento) => {
      if (!pixelsSujosNoInicio) return
      canvas.setPointerCapture(evento.pointerId)
      desenhando = true
      ultimoPonto = pontoNaFoto(evento)
      apagar(ultimoPonto, ultimoPonto)
      setInteragiu(true)
    }
    const aoArrastar = (evento) => {
      if (!desenhando) return
      const ponto = pontoNaFoto(evento)
      apagar(ultimoPonto, ponto)
      ultimoPonto = ponto
      medir(false)
    }
    const aoSoltar = () => {
      if (!desenhando) return
      desenhando = false
      medir(true)
    }

    foto.src = urlFotoSuja
    foto
      .decode()
      .then(() => {
        if (!ativo) return
        canvas.width = foto.naturalWidth
        canvas.height = foto.naturalHeight
        ctx.globalCompositeOperation = 'source-over'
        ctx.drawImage(foto, 0, 0)
        pixelsSujosNoInicio = contarPixelsSujos()
        setPronto(true)
      })
      .catch(() => {
        // Sem a foto suja, o canvas fica vazio e o carro limpo embaixo continua visível.
      })

    canvas.addEventListener('pointerdown', aoTocar)
    canvas.addEventListener('pointermove', aoArrastar)
    canvas.addEventListener('pointerup', aoSoltar)
    canvas.addEventListener('pointercancel', aoSoltar)
    return () => {
      ativo = false
      canvas.removeEventListener('pointerdown', aoTocar)
      canvas.removeEventListener('pointermove', aoArrastar)
      canvas.removeEventListener('pointerup', aoSoltar)
      canvas.removeEventListener('pointercancel', aoSoltar)
    }
  }, [urlFotoSuja, rodada])

  // Alternativa sem gesto (teclado, leitor de tela ou quem só quer ver o resultado).
  const limparTudo = useCallback(() => {
    setInteragiu(true)
    setProgresso(1)
  }, [])

  const sujarDeNovo = useCallback(() => {
    setProgresso(0)
    setInteragiu(false)
    setRodada((r) => r + 1)
  }, [])

  return {
    canvasRef,
    progresso,
    terminou: progresso >= LIMITE_CONCLUSAO,
    interagiu,
    pronto,
    limparTudo,
    sujarDeNovo,
  }
}

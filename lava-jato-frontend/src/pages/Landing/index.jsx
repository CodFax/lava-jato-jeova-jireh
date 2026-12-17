import { useState } from 'react'
import Header from '../../components/landing/Header'
import PasseODedoSection from '../../components/landing/PasseODedoSection'
import ServicosSection from '../../components/landing/ServicosSection'
import AgendamentoSection from '../../components/landing/AgendamentoSection'
import LocalizacaoSection from '../../components/landing/LocalizacaoSection'
import Rodape from '../../components/landing/Rodape'
import BotaoWhatsApp from '../../components/landing/BotaoWhatsApp'
import { useServicos } from '../../hooks/useServicos'

// Página principal (ver docs/direcao-criativa.md):
// passe o dedo (abertura) → serviços → agendamento → localização.
export default function Landing() {
  const servicos = useServicos()
  const [servicoEscolhido, setServicoEscolhido] = useState(null)
  const servicoId = servicoEscolhido ?? servicos[0]?.id ?? null

  function agendarServico(id) {
    setServicoEscolhido(id)
    document.getElementById('agendar')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Header />
      <main>
        <PasseODedoSection servicos={servicos} />
        <ServicosSection servicos={servicos} onAgendar={agendarServico} />
        <AgendamentoSection servicos={servicos} servicoId={servicoId} onSelecionarServico={setServicoEscolhido} />
        <LocalizacaoSection />
      </main>
      <Rodape />
      <BotaoWhatsApp />
    </>
  )
}

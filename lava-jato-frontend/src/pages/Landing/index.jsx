import { useState } from 'react'
import Header from '../../components/landing/Header'
// LEGADO (direção "Neon Noturno"): abertura antiga, trocada pelo TunelSection. Mantida, sem uso.
// import HeroSection from '../../components/landing/HeroSection'
import TunelSection from '../../components/landing/TunelSection'
import PasseODedoSection from '../../components/landing/PasseODedoSection'
import ServicosSection from '../../components/landing/ServicosSection'
// LEGADO (direção "Neon Noturno"): onda entre serviços e agendamento. Mantida, sem uso.
// import OndaDivisoria from '../../components/landing/OndaDivisoria'
import AgendamentoSection from '../../components/landing/AgendamentoSection'
import LocalizacaoSection from '../../components/landing/LocalizacaoSection'
import Rodape from '../../components/landing/Rodape'
import BotaoWhatsApp from '../../components/landing/BotaoWhatsApp'
import { useServicos } from '../../hooks/useServicos'

// Página principal (direção "Túnel de Lavagem", ver docs/direcao-criativa.md):
// túnel (abertura) → passe o dedo → serviços → agendamento → localização.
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
        {/* <HeroSection servicos={servicos} /> */}
        <TunelSection servicos={servicos} />
        <PasseODedoSection />
        <ServicosSection servicos={servicos} onAgendar={agendarServico} />
        {/* <OndaDivisoria /> */}
        <AgendamentoSection servicos={servicos} servicoId={servicoId} onSelecionarServico={setServicoEscolhido} />
        <LocalizacaoSection />
      </main>
      <Rodape />
      <BotaoWhatsApp />
    </>
  )
}

import { useEffect, useState } from 'react'
import Button from '../../components/Button'
import LoginPainel from '../../components/painel/LoginPainel'
import AbaAgenda from '../../components/painel/AbaAgenda'
import AbaHorarios from '../../components/painel/AbaHorarios'
import AbaBloqueios from '../../components/painel/AbaBloqueios'
import AbaDadosCliente from '../../components/painel/AbaDadosCliente'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { obterSessao, sair } from '../../services/painelService'
import { Page, Wrap, Top, Tabs, Tab } from './styles'

const ABAS = [
  { id: 'agenda', rotulo: 'Agenda', Componente: AbaAgenda },
  { id: 'horarios', rotulo: 'Horários e serviços', Componente: AbaHorarios },
  { id: 'bloqueios', rotulo: 'Bloqueios', Componente: AbaBloqueios },
  { id: 'lgpd', rotulo: 'Dados de cliente', Componente: AbaDadosCliente },
]

// Painel do dono. Esconder as abas sem login é só experiência de uso:
// quem garante o acesso é o back-end, em cada requisição.
export default function Painel() {
  useDocumentTitle('Painel')
  const [estado, setEstado] = useState('verificando') // verificando | deslogado | logado
  const [abaAtiva, setAbaAtiva] = useState(ABAS[0].id)

  useEffect(() => {
    obterSessao()
      .then(() => setEstado('logado'))
      .catch(() => setEstado('deslogado'))
  }, [])

  if (estado === 'verificando') return null
  if (estado === 'deslogado') return <Page><LoginPainel /></Page>

  const { Componente } = ABAS.find((aba) => aba.id === abaAtiva)

  return (
    <Page>
      <Wrap>
        <Top>
          <h1>Painel <b>Jeová Jireh</b></h1>
          <Button variant="small" onClick={() => sair().finally(() => setEstado('deslogado'))}>Sair</Button>
        </Top>
        <Tabs role="tablist" aria-label="Seções do painel">
          {ABAS.map((aba) => (
            <Tab key={aba.id} role="tab" aria-selected={abaAtiva === aba.id} onClick={() => setAbaAtiva(aba.id)}>
              {aba.rotulo}
            </Tab>
          ))}
        </Tabs>
        <div role="tabpanel">
          <Componente />
        </div>
      </Wrap>
    </Page>
  )
}

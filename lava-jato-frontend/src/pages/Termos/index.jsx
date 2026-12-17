import { Link } from 'react-router'
import LegalLayout from '../../components/legal/LegalLayout'
import IdentificacaoEmpresa from '../../components/legal/IdentificacaoEmpresa'
import { NEGOCIO } from '../../constants/negocio'

// Texto-base. Precisa de revisão de advogado antes da publicação.
export default function Termos() {
  return (
    <LegalLayout titulo="Termos de Uso">
      <h2>1. Quem somos</h2>
      <IdentificacaoEmpresa />

      <h2>2. O que o site faz</h2>
      <p>
        Mostra os serviços e preços do lava jato e permite reservar um horário. O agendamento é gratuito. O pagamento é feito
        no local, pelo preço exibido no site no momento da reserva, sem nenhuma taxa extra pelo agendamento.
      </p>

      <h2>3. Confirmação</h2>
      <p>
        Ao concluir, a tela mostra o resumo da reserva (serviço, dia e horário) e o horário fica reservado para você. Você
        pode salvar o resumo na sua agenda ou mandar para o nosso WhatsApp.
      </p>

      <h2>4. Cancelar ou remarcar</h2>
      <p>
        É grátis. Basta avisar pelo WhatsApp {NEGOCIO.whatsappExibicao}, de preferência com antecedência, para liberar o
        horário para outro cliente. Se precisarmos cancelar por algum imprevisto, avisaremos pelo WhatsApp informado.
      </p>

      <h2>5. Uso correto</h2>
      <p>Não é permitido fazer reservas falsas ou em nome de outra pessoa sem autorização. Reservas assim podem ser canceladas.</p>

      <h2>6. Disponibilidade</h2>
      <p>
        Fazemos o possível para o site funcionar sempre, mas ele pode ficar fora do ar em alguns momentos. Nesses casos, fale
        com a gente pelo WhatsApp.
      </p>

      <h2>7. Lei aplicável</h2>
      <p>
        Estes termos seguem a lei brasileira, incluindo o Código de Defesa do Consumidor e a LGPD. O tratamento dos seus dados
        está descrito na <Link to="/privacidade">Política de Privacidade</Link>.
      </p>
    </LegalLayout>
  )
}

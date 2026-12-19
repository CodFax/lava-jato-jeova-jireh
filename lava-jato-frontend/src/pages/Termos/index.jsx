import { Link } from 'react-router'
import LegalLayout from '../../components/legal/LegalLayout'
import IdentificacaoEmpresa from '../../components/legal/IdentificacaoEmpresa'
import { NEGOCIO, FORMAS_DE_PAGAMENTO, CANCELAMENTO } from '../../constants/negocio'
import { formatarPreco } from '../../utils/formatters'

// Texto-base. Precisa de revisão de advogado antes da publicação.
// Mudou o texto? Atualize POLICY_VERSION no front E no back-end.
export default function Termos() {
  return (
    <LegalLayout titulo="Termos de Uso">
      <h2>1. Quem somos</h2>
      <IdentificacaoEmpresa />

      <h2>2. O que o site faz</h2>
      <p>
        Mostra os serviços e preços do lava jato e permite reservar um horário. O agendamento é gratuito. O pagamento é feito
        no local ({FORMAS_DE_PAGAMENTO}), pelo preço exibido no site no momento da reserva, sem nenhuma taxa extra pelo
        agendamento.
      </p>
      <p>
        Atendemos um veículo por vez. O agendamento online vale de segunda a sábado; aos domingos, só emergências combinadas
        pelo WhatsApp.
      </p>

      <h2>3. Confirmação</h2>
      <p>
        Ao concluir, a tela mostra o resumo da reserva (serviço, dia e horário) e o horário fica reservado para você. Você
        pode salvar o resumo na sua agenda ou mandar para o nosso WhatsApp.
      </p>

      <h2>4. Cancelar ou remarcar</h2>
      <p>
        É grátis se você avisar pelo WhatsApp {NEGOCIO.whatsappExibicao} com pelo menos {CANCELAMENTO.antecedenciaHoras} horas
        de antecedência do horário marcado. Cancelamento com menos de {CANCELAMENTO.antecedenciaHoras} horas de antecedência
        gera uma taxa de <b>{formatarPreco(CANCELAMENTO.taxaCentavos)}</b>. Essa regra aparece antes de você confirmar o
        agendamento.
      </p>
      <p>
        Se precisarmos cancelar por algum imprevisto, avisaremos pelo WhatsApp informado, sem nenhum custo para você.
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

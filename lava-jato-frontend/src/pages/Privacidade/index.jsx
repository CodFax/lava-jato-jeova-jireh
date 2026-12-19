import LegalLayout from '../../components/legal/LegalLayout'
import IdentificacaoEmpresa from '../../components/legal/IdentificacaoEmpresa'
import { NEGOCIO, RETENTION_DAYS } from '../../constants/negocio'

// Texto-base. Precisa de revisão de advogado antes da publicação (ver docs/seguranca/SECURITY-RULES.md).
// Mudou o texto? Atualize POLICY_VERSION no front E no back-end.
export default function Privacidade() {
  const email = <a href={`mailto:${NEGOCIO.email}`}>{NEGOCIO.email}</a>

  return (
    <LegalLayout titulo="Política de Privacidade">
      <h2>1. Quem cuida dos seus dados</h2>
      <IdentificacaoEmpresa />

      <h2>2. Quais dados coletamos</h2>
      <p>Só o necessário para o agendamento:</p>
      <ul>
        <li>nome;</li>
        <li>número de WhatsApp;</li>
        <li>serviço, dia e horário escolhidos;</li>
        <li>data, hora e versão desta política no momento do seu aceite.</li>
      </ul>
      <p>
        Este site <b>não usa</b> cookies de rastreamento, ferramentas de análise de visitas, pixels de anúncio nem fontes ou
        scripts de terceiros. Não fazemos marketing com os seus dados e não os usamos para treinar inteligência artificial.
      </p>

      <h2>3. Para que usamos</h2>
      <p>
        Para registrar e organizar o seu horário, falar com você sobre ele (confirmar, remarcar ou avisar de imprevistos) e
        evitar dois agendamentos no mesmo horário. Bases legais: seu consentimento e os procedimentos preliminares ao serviço
        que você pediu (LGPD, art. 7º, I e V).
      </p>

      <h2>4. Com quem compartilhamos</h2>
      <p>Não vendemos dados. Usamos estes fornecedores, que tratam os dados só para prestar o serviço ao lava jato:</p>
      <ul>
        <li><b>Cloudflare</b>: hospedagem do site e banco de dados dos agendamentos.</li>
        <li><b>Google</b>: o agendamento aparece na Google Agenda do estabelecimento.</li>
        <li><b>Resend</b>: envio do aviso de novo agendamento por e-mail ao estabelecimento.</li>
        <li><b>WhatsApp (Meta)</b>: só se você decidir nos mandar mensagem por lá.</li>
      </ul>
      <p>Esses fornecedores podem processar dados fora do Brasil, com as garantias previstas no art. 33 da LGPD.</p>

      <h2>5. Por quanto tempo guardamos</h2>
      <p>
        Nome e WhatsApp ficam guardados por até {RETENTION_DAYS} dias após a data do agendamento. Depois disso são apagados,
        inclusive da Google Agenda do estabelecimento, e fica só o registro anônimo de que houve um atendimento naquele
        horário.
      </p>

      <h2>6. Seus direitos</h2>
      <p>
        Você pode pedir a qualquer momento para <b>acessar, corrigir, receber uma cópia ou apagar</b> os seus dados, e também
        retirar o seu consentimento (o que cancela agendamentos futuros). Peça pelo e-mail {email} ou pelo WhatsApp.
        Respondemos em até 15 dias. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).
      </p>

      <h2>7. Segurança</h2>
      <p>
        Usamos conexão segura (HTTPS), acesso restrito ao painel do estabelecimento e guardamos só o necessário. Se acontecer
        um incidente com risco relevante para você, avisaremos você e a ANPD nos prazos da lei.
      </p>
      <p>
        Para proteger o site contra robôs e abusos (por exemplo, alguém tentando lotar a agenda), registramos por até 1 dia
        um código gerado a partir do endereço IP da conexão. Não guardamos o IP em si, e esse código não é usado para
        nenhuma outra finalidade. Base legal: legítimo interesse em manter o serviço seguro (LGPD, art. 7º, IX).
      </p>

      <h2>8. Crianças e adolescentes</h2>
      <p>
        O agendamento deve ser feito por maiores de 18 anos ou pelo responsável legal. O site não tem conteúdo nem anúncios
        direcionados a crianças e adolescentes.
      </p>

      <h2>9. Contato e denúncias</h2>
      <p>Dúvidas sobre privacidade, pedidos de titular e denúncias de conteúdo ou de violação de direito autoral: {email}.</p>
    </LegalLayout>
  )
}

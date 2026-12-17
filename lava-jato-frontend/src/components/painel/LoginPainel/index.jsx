import Button from '../../Button'
import { Notice } from '../PainelUi'
import { URL_LOGIN_GOOGLE } from '../../../services/painelService'
import { Box } from './styles'

// Códigos que o back-end devolve em /painel?erro=... (nunca detalhes técnicos).
const MENSAGENS_DE_ERRO = {
  negado: 'Essa conta Google não tem acesso ao painel.',
  sessao: 'O login expirou ou foi interrompido. Tente de novo.',
  google: 'Não foi possível falar com o Google agora. Tente de novo.',
  tentativas: 'Muitas tentativas. Aguarde 15 minutos e tente de novo.',
}

export default function LoginPainel() {
  const codigo = new URLSearchParams(window.location.search).get('erro')
  const erro = codigo && (MENSAGENS_DE_ERRO[codigo] || 'Não foi possível entrar. Tente de novo.')

  return (
    <Box>
      <h1>
        Painel <b>Jeová Jireh</b>
      </h1>
      <p>Entre com a conta Google autorizada do lava jato.</p>
      {erro && <Notice $error role="alert">{erro}</Notice>}
      <Button href={URL_LOGIN_GOOGLE}>Entrar com Google</Button>
    </Box>
  )
}

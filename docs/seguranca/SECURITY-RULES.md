# SECURITY-RULES — Lava Jato Jeová Jireh

Registro da pesquisa de segurança, das regras aplicadas e do que falta.
Base técnica: **não substitui a revisão de um advogado** (LGPD/CDC) nem um pentest.

Caminhos citados são relativos à raiz do repositório.

## 1. Pesquisa feita

| Data | Fonte | Link | O que foi usado |
|---|---|---|---|
| 16/12/2026 | OWASP Top 10:2025 (oficial) | https://owasp.org/Top10/2025/ | Categorias confirmadas: A01 Broken Access Control (inclui SSRF), A02 Security Misconfiguration, A03 Software Supply Chain Failures (nova), A10 Mishandling of Exceptional Conditions (nova); Logging & Alerting Failures na lista. **Posições A04–A09 não conferidas na fonte oficial**: revisar antes de publicar. |
| 16/12/2026 | Cobertura do lançamento (The Register) | https://www.theregister.com/2025/11/11/new_owasp_top_ten_broken/ | Confirma A01 Broken Access Control no topo. |
| 16/12/2026 | Cloudflare Workers: limites | https://developers.cloudflare.com/workers/platform/limits | Plano Free: **10 ms de CPU por requisição** e 100 mil requisições/dia. Decidiu o modelo de login (ver seção 5). |
| 16/12/2026 | OWASP Password Storage Cheat Sheet | https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html | Argon2id m=19 MiB, t=2, p=1. Medido: ~236 ms de CPU por verificação, inviável no plano Free. Por isso o projeto **não guarda senha** (login com Google). |
| 16/12/2026 | `npm audit` + GitHub Advisories (estrutura antiga) | GHSA-x8mw-p69m-v3mx, GHSA-gxm5-99cw-xjw9, GHSA-67mh-4wv8-2f99, GHSA-f88m-g3jw-g9cj, GHSA-rgj7-g3m4-5g8c, GHSA-wq5f-xc86-pv6w | Todos em ferramentas de desenvolvimento (vite 5 / wrangler 3). Corrigido com vite 8 e wrangler 4. |
| 16/12/2026 | `npm audit` + GitHub Advisory (estrutura nova) | https://github.com/advisories/GHSA-rmxm-3fg6-px4f | `@hono/node-server` 1.19.10–2.1.2: `serveStatic` decodifica o caminho duas vezes e pode pular middleware. Usado só no servidor de desenvolvimento e sem `serveStatic`, mas atualizado para **2.1.13** mesmo assim → **0 vulnerabilidades**. ESLint atualizado para a 10 (a 9 saiu de suporte). |
| 16/12/2026 | Regras internas de segurança e LGPD (enviadas pelo responsável do projeto) | — | Aplicadas nas seções 2 e 3. ECA Digital (Lei 15.211/2025) citado pelas regras internas, **não conferido na fonte oficial**. |

Repetir esta pesquisa **antes de publicar**: avisos novos do Hono, Cloudflare Workers, React e Vite, e `npm audit` na raiz.

## 2. O que foi aplicado (segurança)

| Regra / OWASP | Como está no código |
|---|---|
| Sem `admin` na URL | Painel em `/painel`, API em `/api/painel/*`. O caminho **não é** a proteção; ele só fica fora de buscadores (`X-Robots-Tag: noindex` e `no-store`). |
| A01: validar login e permissão em toda requisição | `lava-jato-backend/src/middlewares/requireAdmin.js` roda em **toda** rota de `/api/painel/*`. Confere a assinatura HMAC-SHA256 do cookie `lj_sessao`, a validade (12 h) e se o e-mail **ainda** está em `ADMIN_EMAILS`. Tirar um e-mail da lista corta o acesso na hora. Só existe um papel (dono). Testes: `lava-jato-backend/tests/app.test.js` e `sessao.test.js`. |
| Sem senha guardada | Login com Google (OAuth 2.0 Authorization Code + **PKCE S256 + state + nonce**), em `lava-jato-backend/src/services/googleOAuthService.js`. O `id_token` vem direto do endpoint de token do Google (canal TLS servidor→Google) e é conferido: `aud`, `iss`, `exp`, `nonce`, `email_verified` e lista de e-mails autorizados. O Google cuida da senha e do 2FA. |
| Cookies | Sessão: `HttpOnly; Secure; SameSite=Strict; Path=/`, 12 h. Fluxo OAuth (`lj_oauth`): `HttpOnly; Secure; SameSite=Lax`, só em `/api/auth/callback`, 10 min. |
| Limite de tentativas | `lava-jato-backend/src/services/limiteTentativasService.js`: 5 falhas/15 min por IP e 30/15 min no total, no callback do login. Guarda só o HMAC do IP. |
| Texto do usuário não confiável | Validação no servidor em `lava-jato-backend/src/validators/` (nome 2–60, WhatsApp 10–11 dígitos, data e hora por regex, serviço existente e ativo, limites das configurações). **Todas** as consultas D1 são parametrizadas (`.bind`) em `src/repositories/`. O React escapa a saída. Campo-isca anti-robô. Corpo limitado a 16 KB (413). Máximo de 3 agendamentos futuros por WhatsApp. |
| A10: erros | `lava-jato-backend/src/middlewares/errorHandler.js`: erro inesperado vira "Erro interno. Tente novamente em instantes."; o log (`src/utils/logger.js`) leva contexto e mensagem técnica truncada, **sem corpo, token ou dado pessoal**. |
| Chaves só no servidor | Segredos só em variáveis do Cloudflare (`wrangler secret put`) e, localmente, em `lava-jato-backend/.dev.vars` (fora do Git). Lista em `lava-jato-backend/.dev.vars.example`. Nenhuma chave no bundle do front. |
| A02: configuração | `lava-jato-frontend/public/_headers`: CSP (`script-src 'self'`, `frame-ancestors 'none'`, `object-src 'none'`), HSTS, `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`. Na API, `secureHeaders` do Hono e `Cache-Control: no-store`. Exceção documentada: `style-src 'unsafe-inline'`, porque styled-components e GSAP injetam estilo (não há script inline). |
| CSRF | Cookie `SameSite=Strict` + escrita na API só com `Content-Type: application/json` (415 caso contrário), em `src/middlewares/jsonOnly.js`. |
| Reserva dupla | Índice único `(date, time, slot_no)` para agendamentos confirmados. Testado com 4 reservas simultâneas no mesmo horário (capacidade 2): 2 aceitas, 2 recusadas com 409. |
| A03: cadeia de suprimentos | `package-lock.json` versionado na raiz (workspaces), `npm audit` limpo, poucas dependências de produção (hono; no front react, react-dom, react-router, styled-components, gsap, @fontsource). Scripts de instalação do esbuild e do workerd não foram liberados. |
| HTTPS | Cloudflare serve só HTTPS + HSTS. |

## 3. O que foi aplicado (LGPD / consumidor)

- **Consentimento**: caixa **desmarcada** obrigatória no agendamento. O servidor recusa sem ela ou com versão diferente da política atual (`POLICY_VERSION`). Grava `consent_at` (UTC) e `consent_version`.
- **Marketing**: não há, então não existe consentimento de marketing a pedir.
- **Menores**: sem conteúdo restrito, sem rede social embutida, sem anúncio. A Política pede agendamento por maior de 18 anos ou responsável. Nenhum rastreador.
- **Mínimo necessário**: nome, WhatsApp, serviço, data/hora e registro do aceite.
- **Prazo de guarda**: 180 dias após a data do agendamento, nome e telefone são anonimizados (`src/services/retencaoService.js`). Tentativas de login: 1 dia.
- **Direitos do titular**: aba "Dados de cliente" no painel para consultar, **baixar (JSON)** e **apagar** tudo de um WhatsApp (também apaga os eventos na agenda). O telefone vai no corpo de um POST, **nunca na URL**.
- **Rastreadores**: nenhum. Fontes servidas pelo próprio site. Sem analytics, pixel ou SDK de anúncio.
- **Fornecedores (operadores)**: Cloudflare (hospedagem e banco), Google (login e agenda do dono), Resend (e-mail ao dono, opcional). Listados na Política. **Pendente**: guardar os DPAs.
- **Transparência**: rodapé e páginas `/privacidade` e `/termos` com nome, endereço, e-mail e contato. Preço sem taxa extra; pagamento no local (sem compra online, então não há fluxo de arrependimento de 7 dias; cancelamento grátis pelo WhatsApp).
- **Denúncias e direito autoral**: canal pelo e-mail informado na Política.
- **Licenças**: Barlow e Barlow Condensed (SIL OFL 1.1); GSAP (licença sem custo da GreenSock/Webflow; conferir termos atuais antes de publicar). **Foto do carro do hero**: enviada pelo responsável do projeto (original em `docs/referencias/`, fora do Git), **origem e licença não confirmadas**. Se for banco de imagens, precisa de licença; e não deve ser apresentada como serviço feito pelo lava jato.

## 4. Incidente de segurança (procedimento)

1. Conter: trocar `SESSION_SECRET` (derruba todas as sessões), revisar `ADMIN_EMAILS`, revogar o segredo OAuth e as chaves Google/Resend.
2. Avaliar quais dados e quem foi afetado.
3. Se houver risco ou dano relevante: comunicar **ANPD e titulares em até 3 dias úteis** (prazo em dobro para agente de pequeno porte).
4. Registrar o incidente e guardar o registro por **no mínimo 5 anos**.

## 5. Decisões

- **Login com Google em vez de senha** (16/12/2026): Argon2id custa ~236 ms de CPU contra 10 ms do plano Free. Com Google, o sistema não guarda senha nenhuma e continua no plano gratuito.

## 6. Pendências antes de publicar

- [ ] **CNPJ ou CPF** do responsável (rodapé e políticas mostram "(a informar)").
- [ ] Origem e licença da foto do carro.
- [ ] Revisão de advogado da Política e dos Termos.
- [ ] Conferir posições A04–A09 do OWASP Top 10:2025 na fonte oficial e repetir `npm audit`.
- [ ] Backup: confirmar o Time Travel do D1 e exportar o banco periodicamente (`wrangler d1 export`).
- [ ] Guardar DPAs (Cloudflare, Google, Resend).
- [ ] Avaliar as atualizações grandes ainda não feitas: Hono 5, React 19, React Router 8.

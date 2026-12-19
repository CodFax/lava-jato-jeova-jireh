# SECURITY-RULES — Lava Jato Jeová Jireh

Registro da pesquisa de segurança, das regras aplicadas e do que falta.
Base técnica: **não substitui a revisão de um advogado** (LGPD/CDC) nem um pentest.

Caminhos citados são relativos à raiz do repositório.

## 1. Pesquisa feita

| Data | Fonte | Link | O que foi usado |
|---|---|---|---|
| 16/12/2026 | OWASP Top 10:2025 (oficial) | https://owasp.org/Top10/2025/ | Categorias confirmadas: A01 Broken Access Control (inclui SSRF), A02 Security Misconfiguration, A03 Software Supply Chain Failures (nova), A10 Mishandling of Exceptional Conditions (nova). |
| 17/12/2026 | OWASP Top 10:2025: introdução oficial + análise da Qualys | https://owasp.org/Top10/2025/0x00_2025-Introduction/ · https://blog.qualys.com/qualys-insights/2026/06/15/what-changed-in-owasp-top-10-2025-and-recommendations-for-each-category | Posições A04–A09 conferidas: A04 Cryptographic Failures, A05 Injection, A06 Insecure Design, A07 Authentication Failures, A08 Software or Data Integrity Failures, A09 Logging & Alerting Failures. Como cada uma está coberta: seção 2. |
| 17/12/2026 | Avisos do Hono em 2026 (GitLab Advisory Database, OSV, Snyk) | https://advisories.gitlab.com/npm/hono/CVE-2026-24473/ · https://osv.dev/vulnerability/GHSA-gq3j-xvxp-8hrf · https://security.snyk.io/vuln/SNYK-JS-HONO-17356391 | Avisos em JWT/JWK, serveStatic, cache, cookies, basicAuth, ipRestriction e adaptadores AWS. O projeto **não usa** esses middlewares (usa só bodyLimit, secureHeaders e cookie com domínio/caminho fixos) e está no Hono **4.13.27**, posterior a todas as correções encontradas. |
| 17/12/2026 | Cloudflare D1: Time Travel e limites | https://developers.cloudflare.com/d1/reference/time-travel/ · https://developers.cloudflare.com/d1/platform/limits | Recuperação de qualquer minuto dos últimos **7 dias** no plano Free (30 no pago), sem custo. Base do procedimento de backup (seção 2). |
| 17/12/2026 | `npm audit` na raiz (workspaces) | — | **0 vulnerabilidades**. |
| 16/12/2026 | Cobertura do lançamento (The Register) | https://www.theregister.com/2025/11/11/new_owasp_top_ten_broken/ | Confirma A01 Broken Access Control no topo. |
| 16/12/2026 | Cloudflare Workers: limites | https://developers.cloudflare.com/workers/platform/limits | Plano Free: **10 ms de CPU por requisição** e 100 mil requisições/dia. Decidiu o modelo de login (ver seção 5). |
| 16/12/2026 | OWASP Password Storage Cheat Sheet | https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html | Argon2id m=19 MiB, t=2, p=1. Medido: ~236 ms de CPU por verificação, inviável no plano Free. Por isso o projeto **não guarda senha** (login com Google). |
| 16/12/2026 | `npm audit` + GitHub Advisories (estrutura antiga) | GHSA-x8mw-p69m-v3mx, GHSA-gxm5-99cw-xjw9, GHSA-67mh-4wv8-2f99, GHSA-f88m-g3jw-g9cj, GHSA-rgj7-g3m4-5g8c, GHSA-wq5f-xc86-pv6w | Todos em ferramentas de desenvolvimento (vite 5 / wrangler 3). Corrigido com vite 8 e wrangler 4. |
| 16/12/2026 | `npm audit` + GitHub Advisory (estrutura nova) | https://github.com/advisories/GHSA-rmxm-3fg6-px4f | `@hono/node-server` 1.19.10–2.1.2: `serveStatic` decodifica o caminho duas vezes e pode pular middleware. Usado só no servidor de desenvolvimento e sem `serveStatic`, mas atualizado para **2.1.13** mesmo assim → **0 vulnerabilidades**. ESLint atualizado para a 10 (a 9 saiu de suporte). |
| 16/12/2026 | Regras internas de segurança e LGPD (enviadas pelo responsável do projeto) | — | Aplicadas nas seções 2 e 3. ECA Digital (Lei 15.211/2025) citado pelas regras internas, **não conferido na fonte oficial**. |
| 18/12/2026 | Auditoria de segurança completa do código (commit `ec79029`, perfil standard, testes só em sandbox local sem rede) | Relatório fora do repositório: `~/security-audit-skill/lava-jato-jeova-jireh/run-1/REPORT.md` | 1 falha média, 4 baixas e 1 que dependia da configuração da Cloudflare. Todas corrigidas no código; ver seção 7. |

Repetir esta pesquisa **antes de publicar**: avisos novos do Hono, Cloudflare Workers, React e Vite, e `npm audit` na raiz.

## 2. O que foi aplicado (segurança)

| Regra / OWASP | Como está no código |
|---|---|
| Sem `admin` na URL | Painel em `/painel`, API em `/api/painel/*`. O caminho **não é** a proteção; ele só fica fora de buscadores (`X-Robots-Tag: noindex` e `no-store`). |
| A01: validar login e permissão em toda requisição | `lava-jato-backend/src/middlewares/requireAdmin.js` roda em **toda** rota de `/api/painel/*`. Confere a assinatura HMAC-SHA256 do cookie `lj_sessao`, a validade (12 h) e se o e-mail **ainda** está em `ADMIN_EMAILS`. Tirar um e-mail da lista corta o acesso na hora. Só existe um papel (dono). Testes: `lava-jato-backend/tests/app.test.js` e `sessao.test.js`. |
| Sem senha guardada | Login com Google (OAuth 2.0 Authorization Code + **PKCE S256 + state + nonce**), em `lava-jato-backend/src/services/googleOAuthService.js`. O `id_token` vem direto do endpoint de token do Google (canal TLS servidor→Google) e é conferido: `aud`, `iss`, `exp`, `nonce`, `email_verified` e lista de e-mails autorizados. O Google cuida da senha e do 2FA. |
| Cookies | Sessão: `HttpOnly; Secure; SameSite=Strict; Path=/`, 12 h. Fluxo OAuth (`lj_oauth`): `HttpOnly; Secure; SameSite=Lax`, só em `/api/auth/callback`, 10 min. |
| Limite de tentativas | `lava-jato-backend/src/services/limiteTentativasService.js`: 5 falhas/15 min **por IP** no callback do login (inclusive falha na troca do código com o Google). Sem teto geral: ele deixava qualquer anônimo travar o login do dono (auditoria de 18/12/2026). Guarda só o HMAC do IP. |
| Limite de agendamentos | `lava-jato-backend/src/services/limiteAgendamentoService.js`: no máximo 6 tentativas válidas de agendamento por conexão (HMAC do IP) em 24 h; a tentativa é gravada antes de contar, para pedidos simultâneos não passarem juntos. Somado ao limite de 3 agendamentos futuros por WhatsApp. **Recomendado também**: regra de Rate Limiting da Cloudflare para `POST /api/agendamentos` (ver `docs/deploy.md`). |
| Texto do usuário não confiável | Validação no servidor em `lava-jato-backend/src/validators/` (nome 2–60, WhatsApp 10–11 dígitos, data **de calendário real** e hora, serviço existente e ativo, limites das configurações, bloqueio de no máximo 120 dias). **Todas** as consultas D1 são parametrizadas (`.bind`) em `src/repositories/`. O React escapa a saída; o arquivo `.ics` escapa o texto (RFC 5545). Campo-isca anti-robô. Corpo limitado a 16 KB (413). Máximo de 3 agendamentos futuros por WhatsApp. |
| A10: erros | `lava-jato-backend/src/middlewares/errorHandler.js`: erro inesperado vira "Erro interno. Tente novamente em instantes."; o log (`src/utils/logger.js`) leva contexto e mensagem técnica truncada, **sem corpo, token ou dado pessoal**. |
| Chaves só no servidor | Segredos só em variáveis do Cloudflare (`wrangler secret put`) e, localmente, em `lava-jato-backend/.dev.vars` (fora do Git). Lista em `lava-jato-backend/.dev.vars.example`. Nenhuma chave no bundle do front. |
| A02: configuração | `lava-jato-frontend/public/_headers`: CSP (`script-src 'self'`, `frame-ancestors 'none'`, `object-src 'none'`), HSTS, `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`. Na API, `secureHeaders` do Hono e `Cache-Control: no-store`. Exceção documentada: `style-src 'unsafe-inline'`, porque styled-components e GSAP injetam estilo (não há script inline). |
| CSRF | Cookie `SameSite=Strict` + escrita na API só com `Content-Type` exatamente `application/json` (415 caso contrário), em `src/middlewares/jsonOnly.js`. |
| Reserva dupla | Índice único `(date, time, slot_no)` para agendamentos confirmados. Testado com 4 reservas simultâneas no mesmo horário (capacidade 2): 2 aceitas, 2 recusadas com 409. |
| A03: cadeia de suprimentos | `package-lock.json` versionado na raiz (workspaces), `npm audit` limpo, poucas dependências de produção (hono; no front react, react-dom, react-router, styled-components, gsap, @fontsource). Scripts de instalação do esbuild e do workerd não foram liberados. |
| HTTPS | Cloudflare serve só HTTPS + HSTS. |
| Backup | Automático: Time Travel do D1 (7 dias no plano Free). Manual: `npm run db:backup` exporta o banco de produção para `lava-jato-backend/backups/` (fora do Git, porque tem dados pessoais). Procedimento em `docs/deploy.md`. |

### Cobertura do OWASP Top 10:2025

| Categoria | Como está coberta |
|---|---|
| A01 Broken Access Control | `requireAdmin` em toda rota do painel; e-mail reconferido a cada requisição. |
| A02 Security Misconfiguration | `_headers` (CSP, HSTS etc.), `secureHeaders`, `no-store` na API, `noindex` no painel. |
| A03 Software Supply Chain Failures | Lockfile, `npm audit` limpo, poucas dependências, scripts de instalação não liberados. |
| A04 Cryptographic Failures | Sem senha guardada; HMAC-SHA256 com segredo do servidor; PKCE S256; HTTPS + HSTS; comparação em tempo constante. |
| A05 Injection | SQL só com `.bind()`; validação no servidor; React escapa a saída; sem `dangerouslySetInnerHTML`. |
| A06 Insecure Design | Vaga garantida pelo índice único do banco; limite de 3 agendamentos futuros por WhatsApp; campo-isca anti-robô. |
| A07 Authentication Failures | Login delegado ao Google (com 2FA dele); `state` + `nonce` + PKCE; cookie `HttpOnly; Secure; SameSite=Strict`; limite de tentativas. |
| A08 Software or Data Integrity Failures | Sessão e fluxo OAuth assinados com HMAC; `id_token` lido direto do endpoint do Google por TLS e com `aud`/`iss`/`exp` conferidos. |
| A09 Logging & Alerting Failures | Log estruturado em JSON sem dados pessoais; observabilidade do Worker ligada (`[observability]`). **Pendente**: alerta de erro (ex.: notificação da Cloudflare). |
| A10 Mishandling of Exceptional Conditions | Tratador central de erros com mensagem genérica; tarefas em segundo plano com `catch` e log. |

## 3. O que foi aplicado (LGPD / consumidor)

- **Consentimento**: caixa **desmarcada** obrigatória no agendamento. O servidor recusa sem ela ou com versão diferente da política atual (`POLICY_VERSION`). Grava `consent_at` (UTC) e `consent_version`.
- **Marketing**: não há, então não existe consentimento de marketing a pedir.
- **Menores**: sem conteúdo restrito, sem rede social embutida, sem anúncio. A Política pede agendamento por maior de 18 anos ou responsável. Nenhum rastreador.
- **Mínimo necessário**: nome, WhatsApp, serviço, data/hora e registro do aceite. Para segurança, um HMAC do IP por 1 dia (nunca o IP), declarado na Política (seção 7) com base no legítimo interesse; `POLICY_VERSION` subiu para `2026-12-18` nos dois lados em 18/12/2026.
- **Prazo de guarda**: 180 dias após a data do agendamento, o evento sai da Google Agenda do dono e só então nome e telefone são anonimizados no banco (`src/services/retencaoService.js`). Roda após cada agendamento e num Cron Trigger diário (`wrangler.toml`, `src/index.js`), em lotes de 20; se o Google falhar, tenta de novo na próxima execução. Tentativas de login e de agendamento (HMAC do IP): 1 dia.
- **Direitos do titular**: aba "Dados de cliente" no painel para consultar, **corrigir** (nome e WhatsApp, também nos eventos futuros da agenda), **baixar (JSON)** e **apagar** tudo de um WhatsApp. A exclusão tira os eventos da Google Agenda **antes** de apagar no banco; se o Google falhar, nada é apagado e o painel mostra erro para o dono repetir. O telefone vai no corpo de um POST, **nunca na URL**.
- **Rastreadores**: nenhum. Fontes servidas pelo próprio site. Sem analytics, pixel ou SDK de anúncio.
- **Fornecedores (operadores)**: Cloudflare (hospedagem e banco), Google (login e agenda do dono), Resend (e-mail ao dono, opcional). Listados na Política. **Pendente**: guardar os DPAs.
- **Transparência**: rodapé e páginas `/privacidade` e `/termos` com nome, responsável, CPF, endereço, e-mail e contato. Preço sem taxa extra; pagamento no local por cartão, dinheiro ou Pix (sem compra online, então não há fluxo de arrependimento de 7 dias). Cancelamento grátis pelo WhatsApp com pelo menos 2 h de antecedência; depois disso, taxa de R$ 15,00, informada antes da confirmação. Os Termos mudaram em 18/12/2026, junto com a Política, ainda na versão `2026-12-18` (nenhum texto intermediário chegou a ser publicado).
- **Denúncias e direito autoral**: canal pelo e-mail informado na Política.
- **Licenças**: Barlow e Barlow Condensed (SIL OFL 1.1); GSAP (licença sem custo da GreenSock/Webflow; conferir termos atuais antes de publicar). **Fotos do carro** (`src/assets/images/carro/`): **fotos reais**, conforme informado pelo responsável do projeto em 17/12/2026 (originais em `docs/referencias/`, fora do Git). A foto combinada anterior, de origem não confirmada, foi apagada do projeto.

### Checklist das regras internas de LGPD e consumidor (17/12/2026)

| # | Regra | Situação |
|---|---|---|
| 1 | Caixa desmarcada para Termos e Política | ✅ No agendamento (não existe cadastro de conta). |
| 2 | Registrar data, hora e versão aceita | ✅ `consent_at` e `consent_version`. |
| 3 | Marketing separado e opcional | ➖ Não há marketing. |
| 4 | Crianças e adolescentes | ✅ Política pede maior de 18 anos ou responsável; nada é direcionado a menores. ⚠️ Revisão do advogado. |
| 5 | ECA Digital | ✅ Sem conteúdo restrito, rede social ou anúncio; nenhum rastreador. Lei não conferida na fonte oficial. |
| 6 | Só o necessário | ✅ Nome, WhatsApp, serviço, data/hora e aceite. |
| 7 | Prazo de guarda de cada dado | ✅ Agendamentos 180 dias; tentativas de login 1 dia; Time Travel 7 dias. ⏳ Definir por quanto tempo guardar os backups manuais (sugestão: 30 dias). |
| 8 | Acessar, corrigir, baixar e apagar | ✅ Aba "Dados de cliente" no painel. |
| 9 | Rastreadores só após aceite | ✅ Não há rastreadores, então não há banner. |
| 10 | Revisar SDKs, analytics e pixels | ✅ Nenhum. |
| 11 | Não treinar IA com dados | ✅ Declarado na Política. |
| 12 | Contrato com fornecedores e lista pública | ✅ Lista na Política. ⏳ Guardar os DPAs. |
| 13 | Incidente: ANPD e usuários em 3 dias úteis; registro por 5 anos | ✅ Procedimento na seção 4. |
| 14 | Nome, CNPJ/CPF, endereço, e-mail e contato | ✅ Responsável e CPF informados pelo cliente (18/12/2026), no rodapé e nas páginas legais. |
| 15 | Canal de privacidade | ✅ E-mail na Política. |
| 16 | Arrependimento de 7 dias | ➖ Não há compra online (pagamento no local); cancelamento grátis. |
| 17 | Sem taxas escondidas | ✅ Termos: preço do site, sem taxa extra pelo agendamento. A taxa de cancelamento (R$ 15,00 com menos de 2 h de antecedência, regra do cliente em 18/12/2026) aparece nos Termos, antes do botão de confirmar e na tela de confirmação. ⚠️ Revisão do advogado (CDC). |
| 18 | Assinatura | ➖ Não há. |
| 19 | Descadastro em e-mail de marketing | ➖ Não há e-mail de marketing. |
| 20 | SLA real, nunca 100% | ✅ Termos dizem que o site pode ficar fora do ar. |
| 21 | Sem avaliação falsa ou selo falso | ✅ Nenhuma avaliação, número ou selo no site. |
| 22 | Licenças de código, fontes e imagens | ✅ Fontes OFL; dependências de código aberto; fotos reais do carro (informado pelo responsável, 17/12/2026). |
| 23 | Canal de denúncia e direito autoral | ✅ E-mail na Política (seção 9). |

## 4. Incidente de segurança (procedimento)

1. Conter: trocar `SESSION_SECRET` (derruba todas as sessões), revisar `ADMIN_EMAILS`, revogar o segredo OAuth e as chaves Google/Resend.
2. Avaliar quais dados e quem foi afetado.
3. Se houver risco ou dano relevante: comunicar **ANPD e titulares em até 3 dias úteis** (prazo em dobro para agente de pequeno porte).
4. Registrar o incidente e guardar o registro por **no mínimo 5 anos**.

## 5. Decisões

- **Mapa ilustrado em vez de Google Maps embutido** (17/12/2026): um mapa do Google em `<iframe>` carrega cookies e rastreadores de terceiros antes de qualquer consentimento (regra 9) e exigiria afrouxar a CSP (`frame-src`). O site mostra um mapa ilustrativo em SVG, marcado como "Mapa ilustrativo", e o botão "Abrir no Google Maps" leva ao mapa real só quando o visitante escolhe.
- **Redesenho "Passe o Dedo" sem dependência nova** (17/12/2026): canvas do próprio navegador e GSAP/ScrollTrigger, que já estavam no projeto. A CSP não mudou: as fotos são do próprio site.
- **Login com Google em vez de senha** (16/12/2026): Argon2id custa ~236 ms de CPU contra 10 ms do plano Free. Com Google, o sistema não guarda senha nenhuma e continua no plano gratuito.

## 6. Pendências antes de publicar

- [x] CPF do responsável (18/12/2026).
- [x] Origem da foto do carro: fotos reais, informado pelo responsável (17/12/2026).
- [ ] Revisão de advogado da Política e dos Termos.
- [x] Conferir posições A04–A09 do OWASP Top 10:2025 e repetir `npm audit` (17/12/2026).
- [x] Procedimento de backup: Time Travel + `npm run db:backup` (17/12/2026).
- [ ] Definir o prazo de guarda dos backups manuais e onde ficam guardados.
- [ ] Ligar um alerta de erros do Worker no painel da Cloudflare (A09).
- [ ] Guardar DPAs (Cloudflare, Google, Resend).
- [ ] Repetir esta pesquisa e o `npm audit` no dia da publicação.
- [ ] Avaliar as atualizações grandes ainda não feitas: Hono 5, React 19, React Router 8.
- [ ] Na Cloudflare: regra de Rate Limiting para `POST /api/agendamentos` e conferir as cotas da Resend e da Calendar API.
- [ ] Aplicar a migration `0003_limite_agendamento.sql` em produção (`npm run db:migrate:remote`).

## 7. Auditoria de 18/12/2026: o que foi corrigido

| Achado | Severidade | Correção |
|---|---|---|
| Qualquer anônimo travava o login do dono com 30 falhas de 6 IPs (teto geral de tentativas) | Média | Limite só por IP (`limiteTentativasService.js`). |
| Agendamento sem limite real (o limite por WhatsApp usa o número que a própria pessoa digita) | A validar (Cloudflare) | Limite por conexão (`limiteAgendamentoService.js`, migration `0003`). |
| Bloqueio acima de 120 dias era cortado sem aviso e reabria dias | Baixa | Recusa com 400 no `bloqueioValidator.js`. |
| Prazo de guarda apagava só o banco e deixava nome e WhatsApp na Google Agenda | Baixa | Remove da Agenda antes de anonimizar; Cron Trigger diário. |
| Exclusão do titular apagava o banco antes da Agenda; falha do Google deixava o evento para sempre | Baixa | Agenda primeiro, banco depois; erro 503 para o dono repetir. |
| Datas inexistentes (ex.: 30/02) viravam apelido de uma data real e furavam capacidade e limites | Baixa | `isDate` exige data de calendário real. |

Reforços aplicados junto: `jsonOnly` compara o tipo exato; o servidor de desenvolvimento escuta só em `127.0.0.1`; o `.ics` escapa o texto; a criação de agendamento respeita o mesmo último dia da grade (`max_days`); as tarefas após o agendamento (Agenda, e-mail, retenção) rodam de forma independente. Reforços que ficaram como recomendação estão no relatório da auditoria.

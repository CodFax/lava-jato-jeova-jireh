# Colocar no ar (Cloudflare Workers + D1)

Todos os comandos a partir de `lava-jato-backend/`, salvo quando indicado. Custo: plano gratuito.

## 1. Conta e banco

```bash
npx wrangler login
npx wrangler d1 create lava-jato-jeova-jireh
```

Copie o `database_id` mostrado para `wrangler.toml` (no lugar de `00000000-...`). Depois, na raiz:

```bash
npm run db:migrate:remote
```

## 2. Login do painel (Google OAuth)

No Google Cloud Console:

1. Crie um projeto e configure a **tela de consentimento OAuth** (tipo Externo, só os escopos `openid` e `email`).
2. Em **Credenciais**, crie um **ID do cliente OAuth** do tipo "Aplicativo da Web".
3. **URIs de redirecionamento autorizados**: `https://SEU-DOMINIO/api/auth/callback` (e, para desenvolvimento, `http://localhost:5173/api/auth/callback` e `http://localhost:8790/api/auth/callback`). Deixe "Origens JavaScript autorizadas" vazio.
4. O cliente OAuth fica no Google Cloud **do desenvolvedor**. O dono não precisa passar senha: ele só entra com a conta Google dele, e o servidor aceita apenas os e-mails de `ADMIN_EMAILS`.
5. Enquanto o app estiver **Em teste** (Google Auth Platform → Público), adicione o Gmail do dono em **Usuários de teste**, ou clique em **Publicar app** (o painel só pede `openid` e `email`, escopos não sensíveis).

Testado em 17/12/2026: login real com Google até o painel, em `http://localhost:8790/painel`.

## 3. Segredos

```bash
npx wrangler secret put GOOGLE_OAUTH_CLIENT_ID
npx wrangler secret put GOOGLE_OAUTH_CLIENT_SECRET
npx wrangler secret put ADMIN_EMAILS        # e-mail(s) Google do dono, separados por vírgula
npx wrangler secret put SESSION_SECRET      # texto aleatório longo, diferente do de desenvolvimento
```

## 4. Opcional: espelhar na Google Agenda do dono

1. No mesmo projeto do Google Cloud, ative a **Google Calendar API**.
2. Crie uma **conta de serviço** e gere uma chave JSON.
3. Na Google Agenda do dono, compartilhe a agenda com o e-mail da conta de serviço, com permissão **"Fazer alterações nos eventos"**.
4. Cadastre:

```bash
npx wrangler secret put GOOGLE_SERVICE_ACCOUNT_JSON   # o JSON inteiro, em uma linha
npx wrangler secret put GOOGLE_CALENDAR_ID            # normalmente o e-mail do dono
```

## 5. Opcional: aviso por e-mail ao dono (Resend)

```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put OWNER_EMAIL
npx wrangler secret put MAIL_FROM    # remetente de um domínio verificado no Resend
```

### Recomendado: limite de agendamentos também na Cloudflare

O código já limita os agendamentos por conexão (6 por dia) e por WhatsApp (3 em aberto). Como segunda camada, no painel da Cloudflare do domínio, crie em **Security > WAF > Rate limiting rules** uma regra para `POST /api/agendamentos` (por exemplo, 10 requisições por IP a cada 10 minutos, ação "Block"). Confira também nos painéis da Resend e do Google Cloud o limite diário de e-mails e a cota da Calendar API, e se o excedente é cobrado ou bloqueado.

O prazo de guarda (LGPD) roda todo dia sozinho pelo Cron Trigger do `wrangler.toml`; não precisa configurar nada.

## 6. Publicar

Na raiz:

```bash
npm run lint && npm test && npm run deploy
```

Para usar um domínio próprio: painel da Cloudflare → Workers → `lava-jato-jeova-jireh` → Domínios e rotas.

## 7. Backup

- **Automático**: o D1 guarda o histórico dos últimos **7 dias** (Time Travel, plano gratuito). Para voltar o banco a um momento:

  ```bash
  npx wrangler d1 time-travel info DB                          # estado atual
  npx wrangler d1 time-travel restore DB --timestamp=2026-12-20T10:00:00-03:00
  ```

  A restauração devolve um "bookmark" do estado anterior, então dá para desfazer.

- **Manual** (recomendado uma vez por semana), na raiz:

  ```bash
  npm run db:backup
  ```

  Gera `lava-jato-backend/backups/AAAA-MM-DD_HHMM.sql`. O arquivo tem **dados pessoais**: suba para um lugar seguro do dono (ex.: Google Drive), apague a cópia local e respeite o prazo de guarda definido em [seguranca/SECURITY-RULES.md](seguranca/SECURITY-RULES.md).

## 8. Conferir depois de publicar

- Fazer um agendamento de teste, ver o horário bloqueado e cancelar pelo painel.
- Entrar no painel com o e-mail do dono e tentar com outro e-mail (deve ser recusado).
- Ver os cabeçalhos de segurança (`curl -I https://SEU-DOMINIO/`).
- Confirmar o backup do D1 (Time Travel) e as pendências de [seguranca/SECURITY-RULES.md](seguranca/SECURITY-RULES.md).

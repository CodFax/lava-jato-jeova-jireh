# Arquitetura

## Visão geral

```
Navegador ──► Cloudflare Worker (um só)
               ├── /api/*  → Hono (lava-jato-backend/src)
               │              └── D1 (SQLite)  ·  Google Agenda (opcional)  ·  Resend (opcional)
               └── resto   → arquivos estáticos (lava-jato-frontend/dist), com fallback de SPA
```

Um único Worker serve a API e o site (configurado em `lava-jato-backend/wrangler.toml`, seção `[assets]`):

- `run_worker_first = ["/api/*"]`: só a API passa pelo código.
- `not_found_handling = "single-page-application"`: `/painel`, `/privacidade` e similares devolvem o `index.html`.
- Cabeçalhos de segurança do site ficam em `lava-jato-frontend/public/_headers`.

Em desenvolvimento, a API roda em Node (`src/server.js`, com `@hono/node-server`) usando o banco D1 local do wrangler. O Vite (porta 5173) repassa `/api` para a porta 8787.

## Site (front-end)

A página principal (`pages/Landing`) monta as seções em ordem: `TunelSection` → `PasseODedoSection` → `ServicosSection` → `AgendamentoSection` → `LocalizacaoSection` → `Rodape`. O porquê de cada uma está em [direcao-criativa.md](direcao-criativa.md).

Animações:

- **Túnel**: GSAP ScrollTrigger muda variáveis CSS; o desenho é todo CSS (`TunelSection/useAnimacaoTunel.js` + `styles.js`).
- **Entradas das seções**: `hooks/useRevelarAoRolar.js`. Basta marcar `data-revelar` (o bloco sobe e aparece) ou `data-desenhar` em um `<svg>` com traços `pathLength="1"` (o traço é desenhado).
- **Passe o dedo**: `PasseODedoSection/useLimparComDedo.js` (canvas + Pointer Events).
- Tudo respeita `prefers-reduced-motion` (`utils/movimento.js`).

Componentes **LEGADO** (direção anterior, sem uso, mantidos de propósito): `HeroSection` e `OndaDivisoria`. Ver a regra "Código legado" no [CLAUDE.md](../CLAUDE.md).

## Rotas da API

| Método e caminho | Acesso | Para quê |
|---|---|---|
| `GET /api/servicos` | público | Serviços ativos e preços |
| `GET /api/disponibilidade` | público | Dias e horários livres (de hoje até `max_days`) |
| `POST /api/agendamentos` | público | Cria agendamento (exige aceite da política) |
| `GET /api/auth/login` | público | Redireciona ao Google |
| `GET /api/auth/callback` | público | Volta do Google, cria a sessão |
| `POST /api/auth/logout` | público | Apaga a sessão |
| `GET /api/painel/sessao` | dono | Confere a sessão |
| `GET`/`DELETE /api/painel/agendamentos(/:id)` | dono | Lista e cancela |
| `GET`/`PUT /api/painel/configuracoes` | dono | Regras, horários e serviços |
| `GET`/`POST`/`DELETE /api/painel/bloqueios(/:id)` | dono | Folgas e feriados |
| `POST /api/painel/titulares/consulta` | dono | Dados de um cliente (LGPD) |
| `POST /api/painel/titulares/correcao` | dono | Corrige nome e/ou WhatsApp de um cliente (LGPD) |
| `POST /api/painel/titulares/exclusao` | dono | Apaga os dados de um cliente (LGPD) |

## Como a vaga é garantida

1. `GET /api/disponibilidade` monta a grade com `montarDias()` (função pura e testada): expediente, pausa, bloqueios, antecedência mínima e capacidade.
2. `POST /api/agendamentos` confere tudo de novo no servidor e insere com `slot_no = 1..capacidade`.
3. O índice único `uq_booking_slot (date, time, slot_no) WHERE status = 'confirmed'` impede duas reservas na mesma vaga, mesmo com pedidos simultâneos. Se todas as vagas estão ocupadas, a resposta é 409 e o site recarrega os horários.
4. Depois de responder, tarefas em segundo plano (`runInBackground`) espelham na Google Agenda, avisam o dono por e-mail e anonimizam agendamentos com mais de 180 dias.

## Login do dono

OAuth 2.0 com Google (Authorization Code + PKCE + state + nonce). O servidor confere o `id_token` e a lista `ADMIN_EMAILS`. A sessão é um cookie assinado com HMAC (`lj_sessao`, 12 h), e o e-mail é conferido de novo contra `ADMIN_EMAILS` a cada requisição. Não existe senha guardada. O motivo está em [seguranca/SECURITY-RULES.md](seguranca/SECURITY-RULES.md).

## Banco (D1)

Migrations em `lava-jato-backend/migrations/`:

- `0001_init.sql`: `services`, `settings`, `hours`, `blocks`, `bookings` e o índice de vaga única.
- `0002_lgpd_security.sql`: colunas de aceite (`consent_at`, `consent_version`) e tabela de tentativas de login.

Nunca edite uma migration já aplicada em produção: crie a próxima (`0003_...sql`).

## Testes

`lava-jato-backend/tests/` (rodar com `npm test` na raiz):

- `disponibilidade.test.js`: grade de horários e fuso de Brasília.
- `agendamentoValidator.test.js`: validação e aceite da política.
- `titularValidator.test.js`: correção de dados do titular.
- `sessao.test.js`: assinatura e permissão da sessão.
- `app.test.js`: proteções HTTP (401, 415, 413, 404, login OAuth) sem precisar de banco.

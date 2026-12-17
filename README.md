<h1 align="center">Lava Jato Jeová Jireh</h1>

<p align="center">
  Site cinematográfico com agendamento online para um lava jato de Juiz de Fora-MG. O cliente vê os serviços, escolhe dia e horário livres e confirma na hora; o dono gerencia tudo num painel protegido por login com Google. Roda no plano gratuito da Cloudflare.
</p>

<p align="center">
  <a href="#-sobre-o-projeto">Sobre o projeto</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-funcionalidades">Funcionalidades</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-tecnologias">Tecnologias</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-ias-utilizadas">IAs utilizadas</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-estrutura-do-projeto">Estrutura do projeto</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-como-executar">Como executar</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-decisões-técnicas">Decisões técnicas</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-bugs-encontrados-no-caminho">Bugs encontrados</a>
</p>

<br>

<p align="center">
  <img alt="Lava Jato Jeová Jireh — carro passando pelo túnel de lavagem, coberto de espuma" src="docs/preview.jpg" width="100%">
</p>

---

## 🏠 Sobre o projeto

O **Lava Jato Jeová Jireh** é um projeto real para cliente: um site
para um lava jato de carros e motos em Juiz de Fora-MG, com
agendamento online dentro da própria página e um painel para o dono.

A direção criativa atual é o **"Túnel de Lavagem"**: conforme a
pessoa rola a página, o carro sujo (foto real) atravessa três arcos de
luz (água, espuma e brilho) e sai limpo, e a palavra "sujos." vira
"brilhando.". Logo depois, o visitante pode **passar o dedo** no carro
e limpá-lo ele mesmo. Tudo isso sem sequestrar a rolagem e com os
botões de agendar visíveis desde o primeiro instante. A primeira
direção ("Neon Noturno") continua no código como legado comentado; o
histórico está em [docs/direcao-criativa.md](docs/direcao-criativa.md).

O projeto tem uma restrição comercial forte: é cobrado por mensalidade
baixa, sem taxa de implantação. Por isso toda a arquitetura foi
pensada para custar zero de operação (Cloudflare Workers + banco D1 no
plano gratuito), sem abrir mão de segurança e das regras da LGPD.

---

## 🧰 Funcionalidades

**Área do cliente**
- Túnel de lavagem: o carro passa por água, espuma e brilho conforme a rolagem (sem sequestrar o scroll)
- "Passe o dedo": o visitante limpa o carro com o dedo ou o mouse (com botão "Limpar tudo" como alternativa)
- Serviços em fichas com desenho em neon, preço claro e botão de agendar
- Agendamento em 4 passos com barra de etapas: serviço, dia, horário e dados
- Só aparecem dias e horários realmente livres (expediente, pausa, folgas e capacidade)
- O horário reservado fica bloqueado na hora para os outros clientes
- Agenda atualizada a cada 30 segundos enquanto a pessoa escolhe
- Confirmação com botão de WhatsApp (mensagem pronta) e arquivo `.ics` para a agenda do celular
- Aceite obrigatório da Política de Privacidade (caixa desmarcada, data e versão gravadas)
- Mapa ilustrativo do endereço (sem Google Maps embutido, sem rastreador) e botão para o mapa real
- Páginas de Política de Privacidade e Termos de Uso, com transição suave a partir do site

**Painel do dono** (`/painel`)
- Login com a conta Google do dono (nenhuma senha guardada no sistema)
- Agenda dos próximos dias agrupada por data, com cancelamento e atalho para o WhatsApp do cliente
- Configuração de duração dos horários, veículos ao mesmo tempo, antecedência e dias à frente
- Dias e horários de atendimento, com pausa de almoço
- Serviços e preços
- Bloqueio de folgas, feriados e imprevistos (avisa se já há agendamento no período)
- Dados de cliente (LGPD): consultar, corrigir, baixar em JSON e apagar tudo de um WhatsApp

**Integrações (opcionais)**
- Espelhamento do agendamento na Google Agenda do dono
- Aviso de novo agendamento por e-mail ao dono

**Geral**
- Responsivo (360 px até desktop)
- `prefers-reduced-motion` e telas baixas mostram o carro limpo direto, sem animação nem entradas animadas
- Nenhum rastreador, analytics ou fonte externa
- Dados dos agendamentos anonimizados após 180 dias

---

## 💻 Tecnologias

**Frontend**
- React
- Vite
- styled-components
- React Router
- GSAP + ScrollTrigger (cena do hero)
- Barlow e Barlow Condensed (via Fontsource, servidas pelo próprio site)

**Backend**
- Node.js + Hono (ES Modules)
- Cloudflare Workers (API e site no mesmo Worker)
- Cloudflare D1 (SQLite), com SQL puro e parametrizado
- Web Crypto (HMAC da sessão, PKCE do OAuth e JWT da conta de serviço do Google)

**Ferramentas**
- Wrangler (banco local, migrations e deploy)
- `node --test` (testes da API)
- ESLint
- npm workspaces
- Python (Pillow + NumPy) para recortar e alinhar a foto do carro

---

## 🤖 IAs utilizadas

- **Claude Code**: usado como par de desenvolvimento durante todo o
  projeto. Leu o briefing, propôs três direções criativas e o plano
  completo (do projeto vazio até o sistema no ar), implementou o front
  e o back, recortou a foto do carro (remoção do fundo e alinhamento
  das versões suja e limpa), fez a pesquisa de segurança registrada em
  `docs/seguranca/` e validou tudo com testes automáticos, testes de
  ponta a ponta na API e prints no navegador em várias larguras.
- Eu conduzi a direção: trouxe o briefing do cliente, defini a
  restrição de custo, escolhi a direção "Neon Noturno", defini as
  regras de segurança e LGPD que o projeto tinha que seguir, escolhi o
  login com Google e a stack (Hono + Cloudflare + D1), mandei a foto
  do carro para a cena do hero e pedi a reorganização em
  `lava-jato-frontend` e `lava-jato-backend` seguindo o padrão dos meus
  outros projetos React.

---

## 👷 Estrutura do projeto

```
lava-jato-frontend/
  public/          # _headers (CSP e cabeçalhos de segurança), robots.txt, favicon
  src/
    pages/         # Landing, Privacidade, Termos e Painel
    components/    # Button, Container, Eyebrow (genéricos)
      landing/     # Header, TunelSection, PasseODedo, Servicos, Agendamento, Localizacao, Rodape (HeroSection = legado)
      painel/      # LoginPainel e as abas Agenda, Horarios, Bloqueios, DadosCliente
      legal/       # layout das páginas legais
    services/      # chamadas à API (tudo passa pelo apiClient.js)
    hooks/         # useDisponibilidade, useServicos, useDocumentTitle
    utils/         # formatação, link do WhatsApp, arquivo .ics
    constants/     # dados do negócio e versão da política
    styles/        # theme.js (cores, fontes, medidas) e GlobalStyles
    assets/        # fotos do carro sujo e limpo (WebP)
lava-jato-backend/
  migrations/      # SQL do banco D1
  src/
    routes/        # liga URL a controller e aplica middlewares
    middlewares/   # requireAdmin, jsonOnly (CSRF), noStore, tratamento de erros
    controllers/   # lê a requisição e devolve JSON
    validators/    # valida e normaliza a entrada
    services/      # regras de negócio, login Google, agenda, e-mail
    repositories/  # SQL parametrizado
    config/        # leitura das variáveis de ambiente
    utils/         # data/hora de Brasília, criptografia, logger
  tests/           # testes da API (node --test)
  wrangler.toml    # Worker, site estático e banco D1
docs/              # arquitetura, deploy, direção criativa e segurança
```

---

## 🔰 Como executar

### Pré-requisitos
- Node.js 24 (mínimo 22.19, exigido pelo wrangler 4)
- npm 11

### Clonar o repositório
```bash
git clone https://github.com/CodFax/lava-jato-jeova-jireh.git
cd lava-jato-jeova-jireh
```

### Instalar
Um único `npm install` na raiz instala o front e o back (workspaces):
```bash
npm install
```

### Variáveis de ambiente
```bash
cp lava-jato-backend/.dev.vars.example lava-jato-backend/.dev.vars
```
Preencha o `.dev.vars` com o ID e o segredo do cliente OAuth do Google,
o e-mail que pode entrar no painel (`ADMIN_EMAILS`) e um texto
aleatório longo em `SESSION_SECRET`. Agenda e e-mail são opcionais: o
site funciona sem eles.

### Banco de dados
```bash
npm run db:migrate:local
```
Isso cria o banco D1 local com as tabelas, os serviços e os horários
padrão.

### Rodar
```bash
npm run dev
```
Site em `http://localhost:5173` e API em `http://localhost:8787/api`
(o Vite repassa `/api` para a API).

### Outros scripts
| Script | O que faz |
|---|---|
| `npm test` | Testes da API |
| `npm run lint` | ESLint nos dois projetos |
| `npm run build` | Gera o site em `lava-jato-frontend/dist` |
| `npm run db:backup` | Exporta o banco de produção para `lava-jato-backend/backups/` (fora do Git) |
| `npm run deploy` | Build + publicação na Cloudflare (passo a passo em [docs/deploy.md](docs/deploy.md)) |

### Acesso ao painel
Não existe usuário e senha de teste: o painel aceita só contas Google
listadas em `ADMIN_EMAILS`. Para testar, coloque o seu e-mail Google
nessa variável e cadastre `http://localhost:5173/api/auth/callback`
como URI de redirecionamento no cliente OAuth.

---

## 🏗️ Decisões técnicas

- **Um Worker só para API e site**: o `wrangler.toml` serve o build do
  React como arquivos estáticos e só manda `/api/*` para o código.
  Um deploy, um domínio, sem CORS e tudo no plano gratuito.
- **Vaga garantida pelo banco, não pela tela**: o front esconde
  horários ocupados, mas quem impede a reserva dupla é o índice único
  `(date, time, slot_no)` para agendamentos confirmados. Testado com 4
  reservas simultâneas no mesmo horário com capacidade 2: 2 aceitas e
  2 recusadas com 409 (e o site recarrega os horários).
- **Grade de horários como função pura**: `montarDias()` recebe
  expediente, pausas, bloqueios, ocupação e "agora" e devolve os
  horários livres, sem tocar no banco. Isso deixou a regra mais
  delicada do sistema fácil de testar.
- **Login com Google em vez de senha**: a regra do projeto pedia
  Argon2id para senhas, mas a verificação mediu ~236 ms de CPU, contra
  10 ms do plano gratuito da Cloudflare. Com Google (OAuth com PKCE,
  state e nonce), o sistema não guarda senha nenhuma, o dono ganha 2FA
  do Google e o custo continua zero.
- **Permissão conferida em toda requisição**: o cookie de sessão é
  assinado com HMAC, e o e-mail dele é comparado com `ADMIN_EMAILS` a
  cada chamada do painel. Tirar um e-mail da lista corta o acesso na
  hora, mesmo com sessão aberta.
- **Camadas no back-end**: `routes → middlewares → controllers →
  validators → services → repositories`. Cada camada tem uma
  responsabilidade, e todo SQL fica nos repositories, sempre com
  `.bind()`.
- **LGPD no código, não só no texto**: aceite gravado com data e
  versão da política, telefone do titular enviado no corpo de um POST
  (nunca na URL), anonimização após 180 dias e exportação/exclusão
  pelo painel, além da correção de nome e WhatsApp.
- **Proteções sem biblioteca extra**: CSRF barrado exigindo JSON nas
  escritas (415), corpo limitado a 16 KB (413), limite de tentativas
  no login guardando só o HMAC do IP, e cabeçalhos de segurança (CSP,
  HSTS, `X-Frame-Options`) no `_headers`.
- **Foto real em vez de ilustração**: a mesma foto do carro sujo e
  limpo foi recortada, teve o fundo removido e as duas versões foram
  alinhadas por busca de silhueta, para a linha de luz revelar uma
  sobre a outra sem "pulo".

---

## 🐛 Bugs encontrados no caminho

Documentando porque fazem parte do processo, não só o resultado final:

- **Página em branco** — `withComponent is not a function`: o
  styled-components 6 removeu esse método. Resolvido trocando por
  blocos `css` compartilhados.
- **Carro já limpo antes de rolar** — o `gsap.to` na variável CSS
  `--p` partia do valor errado. Resolvido com `gsap.fromTo` de 0 a 1 e
  `immediateRender`.
- **Carro fora da tela em notebooks** — em telas baixas (577 px de
  altura) o carro ficava abaixo da dobra. Resolvido com o hero em duas
  colunas no desktop e um modo estático para telas baixas.
- **Login inviável no plano gratuito** — o Argon2id estourava o limite
  de CPU da Cloudflare em mais de 20 vezes. Virou a decisão do login
  com Google.
- **Banco local "vazio"** — o servidor de desenvolvimento abria um
  banco D1 diferente do que recebia as migrations. Resolvido passando
  o `database_id` explicitamente.
- **Redirecionamento em loop para a home** — um `_redirects` antigo
  reescrevia as rotas para `/index.html` e gerava 308. Resolvido
  removendo o arquivo e usando o fallback de SPA da própria Cloudflare.
- **npm quebrado depois de atualizar o Node** — o instalador do
  winget sobrescreveu a pasta de uma versão do nvm. Resolvido
  passando a usar o Node 24 já instalado pelo nvm.
- **Avisos do ESLint 10** — a regra nova do React apontou `setState`
  dentro de `useEffect`. Resolvido derivando o horário válido na
  renderização e reescrevendo a busca de horários com cancelamento.
- **"Quinta-Feira, 17 De Dezembro"** — o `text-transform: capitalize`
  colocava maiúscula em todas as palavras. Resolvido deixando só a
  primeira letra maiúscula na formatação da data.
- **Túnel parado no fim** — com `invalidateOnRefresh`, o GSAP regravava
  o "início" das variáveis CSS já no estado final e a cena não andava.
  Resolvido com um roteiro de `fromTo` (início e fim explícitos).
- **"destroy is not a function" nas páginas legais** — no Chrome atual
  `window.scrollTo()` devolve uma Promise, e o efeito
  `useEffect(() => window.scrollTo(0, 0))` a entregava ao React como
  função de limpeza. Resolvido colocando o corpo do efeito entre chaves.

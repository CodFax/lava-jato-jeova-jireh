# CLAUDE.md — regras do projeto

Vale para pessoas e para agentes de IA que trabalham neste repositório.

## Idioma

- Comunicação, documentação, mensagens de erro e textos do site: **português do Brasil**.
- Nomes de domínio em português (`agendamento`, `bloqueio`, `servico`). Termos técnicos consagrados podem ficar em inglês (`middleware`, `router`, `apiClient`).
- Colunas do banco e campos JSON da API estão em inglês (`date`, `time`, `price_cents`). Não renomeie sem migration e ajuste dos dois lados.

## Stack

- Front: React 18 + Vite, JavaScript (sem TypeScript), ES Modules, styled-components, GSAP, React Router.
- Back: Node + Hono, publicado no Cloudflare Workers, banco Cloudflare D1 (SQLite).
- Sem `require`, sem `var`; prefira `const`.

## Organização do back-end (`lava-jato-backend/src`)

Fluxo de uma requisição: `routes` → `middlewares` → `controllers` → `validators` → `services` → `repositories`.

- **routes**: só liga URL a controller e aplica middlewares.
- **controllers**: lê a requisição, chama validator e service, devolve JSON. Sem regra de negócio.
- **validators**: valida e normaliza a entrada; lança `AppError(400, mensagem)`.
- **services**: regra de negócio e integrações (Google, e-mail).
- **repositories**: SQL. **Sempre** com `.bind()`; nunca concatenar texto do usuário em SQL.
- **config**: leitura das variáveis de ambiente. **constants**: valores fixos. **utils**: funções puras.

## Organização do front-end (`lava-jato-frontend/src`)

- `pages/Nome/index.jsx` (+ `styles.js`): uma pasta por rota.
- `components/Nome/`: componentes genéricos; `components/landing/`, `components/painel/`, `components/legal/`: por área.
- `services/`: chamadas à API (tudo passa por `apiClient.js`). `hooks/`, `utils/`, `constants/`, `styles/` (tema e estilos globais).
- Cores, fontes e medidas vêm de `styles/theme.js`. Não mude o design system sem autorização.
- Direção visual atual: "Túnel de Lavagem" ([docs/direcao-criativa.md](docs/direcao-criativa.md)). Animação de entrada: marque `data-revelar` e use `hooks/useRevelarAoRolar.js`; sempre com alternativa para `prefers-reduced-motion`.

## Código legado (não apagar)

Pedido do responsável: código antigo **não é apagado**, fica comentado.

- **Componente trocado por inteiro**: o arquivo antigo fica onde está, sem alterações, com um cabeçalho `// LEGADO — ...` explicando por que saiu. O `import` e o uso dele ficam comentados na página. Ex.: `components/landing/HeroSection`.
- **Trecho trocado dentro de um arquivo em uso**: a versão anterior fica comentada logo acima da nova, marcada com `antes (Nome da direção):`. Dentro de CSS do styled-components, use `/* ... */` (nunca `//`).
- Apagar legado só com combinação explícita do responsável.

## Segurança (obrigatório)

- Quem garante acesso é o **back-end, em toda requisição**. Esconder botão no front não é segurança.
- Nada de `admin` na URL, e o caminho nunca é a proteção.
- Nenhum segredo no Git ou no front. Segredos em `lava-jato-backend/.dev.vars` (local, ignorado) e `wrangler secret put` (produção). Modelo em `.dev.vars.example`.
- Todo texto do usuário é não confiável: validar no servidor, SQL parametrizado, deixar o React escapar a saída (não usar `dangerouslySetInnerHTML`).
- Erro para o usuário: mensagem genérica. Log: sem senha, token ou dado pessoal.
- Dado pessoal nunca vai na URL (use o corpo de um POST).
- Nova dependência: justificar, rodar `npm audit` e registrar em [docs/seguranca/SECURITY-RULES.md](docs/seguranca/SECURITY-RULES.md).
- Mudou algo de LGPD (dado coletado, prazo, fornecedor)? Atualize a Política (`pages/Privacidade`), suba `POLICY_VERSION` nos **dois** lados e registre no SECURITY-RULES.

## Antes de entregar

```bash
npm run lint && npm test && npm run build
```

- Commits pequenos e frequentes, mensagem no imperativo em português.
- Não publicar (`npm run deploy`) sem autorização do responsável.

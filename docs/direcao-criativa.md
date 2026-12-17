# Direção criativa: "Túnel de Lavagem" (atual)

Aprovada em 17/12/2026, com o "passe o dedo" da direção "Para-brisa na Chuva". Substitui a "Neon Noturno" (histórico no fim deste arquivo).

## Ideia central

O visitante passa o carro pelo túnel de lavagem rolando a página. O site mostra o próprio serviço em vez de um efeito genérico, e o agendamento fica a um toque o tempo todo.

## Cenas (ordem da página)

| # | Seção | Componente | O que acontece |
|---|---|---|---|
| 1 | Túnel (abertura) | `components/landing/TunelSection` | Carro sujo em tela cheia. Ao rolar, três arcos de luz atravessam o carro: **água** (gotas escorrendo), **espuma** (camada branca), **brilho** (revela o carro limpo). No fim, um reflexo passa na lataria e o título muda de "sujos." para "brilhando.". Preços e botões ficam visíveis desde o primeiro instante. |
| 2 | Passe o dedo | `components/landing/PasseODedoSection` | O visitante limpa o carro com o dedo ou o mouse (canvas). Com 60% limpo, o resto sai sozinho e aparece "Ficou assim? Agende o seu.". O botão "Limpar tudo" faz o mesmo sem gesto. |
| 3 | Serviços | `components/landing/ServicosSection` | Fichas com desenho em neon que se desenha ao aparecer, preço grande, duração e botão. |
| 4 | Agendamento | `components/landing/AgendamentoSection` | "Painel de controle": barra de 4 etapas, dica de deslizar os dias no celular, confirmação com check desenhado em neon. |
| 5 | Onde estamos | `components/landing/LocalizacaoSection` | Endereço, botões e **mapa ilustrativo** em SVG (sem Google Maps embutido: nenhum rastreador antes do consentimento). |
| 6 | Rodapé | `components/landing/Rodape` | Marca gigante vazada e dados legais. |

Também: linha de progresso da rolagem no cabeçalho, botão flutuante do WhatsApp que some na seção "Onde estamos" (que já tem WhatsApp), transição suave entre o site e as páginas legais.

## Como a cena do túnel funciona (para manutenção)

- A seção tem 340 svh de altura; o palco interno é `sticky` (a rolagem **não** é sequestrada).
- O GSAP ScrollTrigger só muda **variáveis CSS** na seção: `--p` (progresso geral), `--x1`, `--x2`, `--x3` (posição de cada arco no carro) e `--g` (reflexo final). O roteiro fica em `TunelSection/useAnimacaoTunel.js` (tabela `ROTEIRO`).
- Todo o desenho fica em `TunelSection/styles.js`: cada camada (água, espuma, carro limpo) usa `clip-path` para aparecer só no trecho por onde o arco dela já passou, e `mask` com a própria foto para ficar no formato do carro.
- Nomes e textos das estações ficam em `constants/tunel.js`. **Pendente:** confirmar com o dono se "Água / Espuma / Brilho" descrevem o serviço de verdade.

## Visual

- Cores: fundo `#05070b`, verde neon `#39ff88` (ação e brilho), azul `#2f8cff`, água `#5ad8ff`, espuma `#f4f8ff`. Tokens em `lava-jato-frontend/src/styles/theme.js` (inclui `motion`: curva e tempos de animação).
- Tipografia: Barlow Condensed (títulos) e Barlow (texto), servidas pelo próprio site (licença OFL).
- Fotos: `src/assets/images/carro/` (1120 px e 640 px, WebP). São **fotos reais** enviadas pelo responsável; originais em `docs/referencias/` (fora do Git). Recortadas do fundo branco e alinhadas pixel a pixel (sobreposição de 98,9%), para sobrepor a limpa na suja.
- Texturas de água e espuma: SVG com `feTurbulence` embutido no CSS (`data:`). Nada é baixado de fora.

## Acessibilidade e desempenho

- `prefers-reduced-motion` e telas baixas (altura até 560 px): túnel já no estado final (carro limpo), sem cena presa; entradas das seções sem animação.
- Sem JS, a página mostra o estado final de tudo.
- Todos os botões funcionam sem as animações; o "passe o dedo" tem alternativa por botão.
- O toque só deixa de rolar a página em cima do carro do "passe o dedo" (`touch-action: none` apenas no canvas).
- Celular baixa as fotos de 640 px (`srcset`). Nenhuma dependência nova: só GSAP e ScrollTrigger, que o projeto já usava.

---

# Histórico: direção "Neon Noturno" (16/12/2026 a 17/12/2026)

Mantida para consulta. O código dela continua no projeto, marcado como **LEGADO** (`components/landing/HeroSection` e `components/landing/OndaDivisoria`), com o uso comentado em `pages/Landing/index.jsx`.

## Ideia central

O carro chega sujo e sai brilhando. A página conta isso com a rolagem: o visitante "lava" o carro ao descer.

## Cenas

1. **Hero (assinatura)**: fundo escuro, título "Seu carro e sua moto **sujos.**". Ao rolar, uma linha de luz verde atravessa o carro e revela a mesma foto limpa; a palavra muda para "**brilhando.**". Sem sequestrar a rolagem: o hero é `sticky` e a animação acompanha o scroll (GSAP ScrollTrigger, variável CSS `--p` de 0 a 1).
2. **Serviços**: cartões com preço claro e botão "Agendar".
3. **Transição com água**: uma onda discreta separa o conteúdo do agendamento.
4. **Agendamento**: 4 passos (serviço, dia, horário, dados + aceite), confirmação com botão de WhatsApp e arquivo de agenda (.ics).
5. **Localização e rodapé**: endereço, mapa por link, contato e dados legais.

## Visual

- Cores: fundo `#05070b`, verde neon `#39ff88` (ação e brilho), azul `#2f8cff` (reflexo), texto claro.
- Foto do hero: `src/assets/images/hero/carro-sujo.webp` e `carro-limpo.webp` (856 px), recortadas da foto original combinada.

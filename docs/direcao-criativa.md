# Direção criativa: "Passe o Dedo" (atual)

Definida em 17/12/2026. O próprio visitante lava o carro na primeira tela.

## Ideia central

A abertura do site é uma brincadeira que mostra o serviço: o carro aparece sujo (foto real) e o visitante limpa com o dedo ou o mouse. Ao mesmo tempo, preços e botões de agendar ficam visíveis, então quem só quer agendar não precisa brincar.

## Cenas (ordem da página)

| # | Seção | Componente | O que acontece |
|---|---|---|---|
| 1 | Passe o dedo (abertura) | `components/landing/PasseODedoSection` | Título "Passe o dedo e lave", carro sujo grande e medidor de "% limpo". O dedo/mouse apaga a sujeira (canvas). Com 60% limpo, o resto sai sozinho, aparece "Ficou assim? Agende o seu." e o botão de agendar pulsa. "Limpar tudo" faz o mesmo sem gesto; "Sujar de novo" recomeça. |
| 2 | Serviços | `components/landing/ServicosSection` | Fichas com desenho em neon que se desenha ao aparecer, preço grande, duração e botão. |
| 3 | Agendamento | `components/landing/AgendamentoSection` | Barra de 4 etapas, dica de deslizar os dias no celular, confirmação com check desenhado em neon. |
| 4 | Onde estamos | `components/landing/LocalizacaoSection` | Endereço, botões e **mapa ilustrativo** em SVG (sem Google Maps embutido: nenhum rastreador antes do consentimento). |
| 5 | Rodapé | `components/landing/Rodape` | Marca gigante vazada e dados legais. |

Também: linha de progresso da rolagem no cabeçalho, botão flutuante do WhatsApp que some na seção "Onde estamos" (que já tem WhatsApp), transição suave entre o site e as páginas legais.

## Como o "passe o dedo" funciona (para manutenção)

- `PasseODedoSection/useLimparComDedo.js`: desenha a foto suja num `<canvas>` e apaga onde o ponteiro passa (`destination-out`). Mede a área limpa a cada 250 ms por amostragem. Constantes no topo: tamanho do pincel e limite de conclusão (60%).
- Camadas no `Palco`: foto limpa (fundo) → foto suja comum até o canvas ficar pronto (evita "piscar" o carro limpo ao carregar) → canvas.
- O toque só deixa de rolar a página em cima do carro (`touch-action: none` apenas no canvas).
- No celular o carro vai de ponta a ponta da tela; no desktop a largura também respeita a altura da tela, para tudo caber na primeira dobra.

## Visual

- Cores: fundo `#05070b`, verde neon `#39ff88` (ação e brilho), azul `#2f8cff`, azul-água `#5ad8ff`. Tokens em `lava-jato-frontend/src/styles/theme.js` (inclui `motion`: curva e tempos de animação).
- Tipografia: Barlow Condensed (títulos) e Barlow (texto), servidas pelo próprio site (licença OFL).
- Fotos: `src/assets/images/carro/` (1120 px e 640 px, WebP). São **fotos reais** enviadas pelo responsável; originais em `docs/referencias/` (fora do Git). Recortadas do fundo branco e alinhadas pixel a pixel (sobreposição de 98,9%), para a limpa ficar exatamente embaixo da suja.

## Acessibilidade e desempenho

- Todos os botões funcionam sem o gesto; o "passe o dedo" tem alternativa por botão.
- `prefers-reduced-motion`: sem entradas animadas e sem a dica de "arraste" se movendo.
- Celular baixa as fotos de 640 px (`srcset`). Nenhuma dependência nova.

---

# Histórico

Direções anteriores, já removidas do código (consulta pelo Git, se precisar):

- **"Neon Noturno"** (16/12/2026 a 17/12/2026): primeira versão. O hero escondia o carro sujo atrás de uma linha de luz verde conforme a rolagem; uma onda separava serviços e agendamento. Deixou de herança as cores, a tipografia e o neon usados até hoje.
- **"Túnel de Lavagem"** (17/12/2026): carro atravessando arcos de água, espuma e brilho ao rolar. Testada e descartada pelo cliente no mesmo dia.

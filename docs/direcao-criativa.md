# Direção criativa: "Neon Noturno"

Aprovada em 16/12/2026. Cinematográfica sem exagero: **uma** cena de assinatura e o resto limpo e rápido.

## Ideia central

O carro chega sujo e sai brilhando. A página conta isso com a rolagem: o visitante "lava" o carro ao descer.

## Cenas

1. **Hero (assinatura)**: fundo escuro, título "Seu carro e sua moto **sujos.**". Ao rolar, uma linha de luz verde atravessa o carro e revela a mesma foto limpa; a palavra muda para "**brilhando.**". Sem sequestrar a rolagem: o hero é `sticky` e a animação acompanha o scroll (GSAP ScrollTrigger, variável CSS `--p` de 0 a 1).
2. **Serviços**: cartões com preço claro e botão "Agendar".
3. **Transição com água**: uma onda discreta separa o conteúdo do agendamento.
4. **Agendamento**: 4 passos (serviço, dia, horário, dados + aceite), confirmação com botão de WhatsApp e arquivo de agenda (.ics).
5. **Localização e rodapé**: endereço, mapa por link, contato e dados legais.

## Visual

- Cores: fundo `#05070b`, verde neon `#39ff88` (ação e brilho), azul `#2f8cff` (reflexo), texto claro. Tokens em `lava-jato-frontend/src/styles/theme.js`.
- Tipografia: Barlow Condensed (títulos) e Barlow (texto), servidas pelo próprio site (licença OFL).
- Foto do hero: `src/assets/images/hero/carro-sujo.webp` e `carro-limpo.webp`, recortadas da foto original (guardada em `docs/referencias/`, fora do Git), com o fundo removido e as duas versões alinhadas pixel a pixel.

## Acessibilidade e desempenho

- `prefers-reduced-motion` e telas baixas (altura até 560 px): mostra direto o carro limpo, sem animação.
- Todo o conteúdo e todos os botões funcionam sem a animação.
- Imagens em WebP (~100 KB as duas); páginas legais e painel carregam só quando abertas.

## Pendência de imagem

A origem e a licença da foto do carro não foram confirmadas. Se for de banco de imagens, é preciso licença, e ela não pode ser apresentada como trabalho do lava jato. O ideal é trocar por fotos reais de um carro lavado lá, mantendo o mesmo enquadramento.

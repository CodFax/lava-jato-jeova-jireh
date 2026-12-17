// Design tokens: única fonte de cores, fontes e medidas do site e do painel.
export const theme = {
  colors: {
    bg: '#05070b',
    surface: '#0b1018',
    surfaceAlt: '#111a27',
    line: 'rgba(255,255,255,0.09)',
    text: '#eef3f8',
    textSoft: '#cdd6e0',
    muted: '#9fb0c3', // contraste ~8:1 sobre o fundo
    green: '#39ff88', // verde neon (identidade do cliente)
    greenInk: '#031208', // texto sobre o verde
    blue: '#2f8cff',
    danger: '#ff6b6b',
    whatsapp: '#25d366',
    // Direção "Túnel de Lavagem": cores das estações do túnel.
    water: '#5ad8ff', // água (estação 1)
    foam: '#f4f8ff', // espuma (estação 2); a estação 3 usa o green
  },
  // Movimento: mesma curva e tempos em todo o site.
  motion: {
    easeOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
    rapido: '0.2s',
    medio: '0.45s',
  },
  fonts: {
    display: "'Barlow Condensed', 'Arial Narrow', Impact, sans-serif",
    body: "'Barlow', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  },
  layout: {
    maxWidth: '1120px',
    headerHeight: '68px',
  },
  breakpoints: {
    mobile: '720px',
    desktop: '980px',
  },
}

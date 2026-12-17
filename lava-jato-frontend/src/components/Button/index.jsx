import { StyledButton } from './styles'

/**
 * Botão padrão do projeto.
 * - variant: 'primary' | 'ghost' | 'small' | 'danger'
 * - href: vira link (<a>). Com external, abre em nova aba com rel seguro.
 */
export default function Button({ variant = 'primary', href, external = false, type = 'button', children, ...props }) {
  if (href) {
    const linkExterno = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return (
      <StyledButton as="a" href={href} $variant={variant} {...linkExterno} {...props}>
        {children}
      </StyledButton>
    )
  }
  return (
    <StyledButton type={type} $variant={variant} {...props}>
      {children}
    </StyledButton>
  )
}

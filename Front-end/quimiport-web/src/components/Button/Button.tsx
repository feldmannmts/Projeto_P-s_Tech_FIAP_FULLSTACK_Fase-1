import type { ButtonHTMLAttributes, ReactElement } from 'react';
import { StyledButton } from './Button.styles';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'danger';
  size?: 'md' | 'lg';
}

// Renderiza um botão estilizado com variante de cor e tamanho.
export function Button({
  variant = 'primary',
  size = 'md',
  ...props
}: ButtonProps): ReactElement {
  return <StyledButton $variant={variant} $size={size} {...props} />;
}

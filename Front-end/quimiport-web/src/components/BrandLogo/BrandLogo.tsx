import type { ReactElement } from 'react';
import { SecondLine, Title } from './BrandLogo.styles';

interface BrandLogoProps {
  size?: 'sm' | 'lg';
}

// Exibe a marca QuimiPort no tamanho especificado.
export function BrandLogo({ size = 'lg' }: BrandLogoProps): ReactElement {
  return (
    <Title $size={size}>
      <span>Quimi</span>
      <SecondLine>Port</SecondLine>
    </Title>
  );
}

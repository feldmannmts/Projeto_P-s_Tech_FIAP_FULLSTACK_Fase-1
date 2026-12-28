import type { ReactElement, ReactNode } from 'react';
import { BrandLogo } from '../BrandLogo/BrandLogo';
import {
  BrandPanel,
  Container,
  FormPanel,
  Title,
} from './AuthLayout.styles';

interface AuthLayoutProps {
  title: string;
  children: ReactNode;
}

// Renderiza o layout dividido das páginas de autenticação.
export function AuthLayout({ title, children }: AuthLayoutProps): ReactElement {
  return (
    <Container>
      <BrandPanel>
        <BrandLogo />
      </BrandPanel>

      <FormPanel>
        <Title>{title}</Title>
        {children}
      </FormPanel>
    </Container>
  );
}

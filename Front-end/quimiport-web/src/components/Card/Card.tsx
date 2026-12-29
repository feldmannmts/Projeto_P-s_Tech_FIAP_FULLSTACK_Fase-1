import type { ReactElement, ReactNode } from 'react';
import {
  ActionButton,
  Body,
  Container,
  Header,
  HeaderCode,
  HeaderId,
} from './Card.styles';

interface CardProps {
  id: string | number;
  code: string;
  actionLabel: string;
  onActionClick?: () => void;
  children: ReactNode;
}

// Renderiza o card padrão com cabeçalho, conteúdo e botão de ação.
export function Card({
  id,
  code,
  actionLabel,
  onActionClick,
  children,
}: CardProps): ReactElement {
  return (
    <Container>
      <Header>
        <HeaderId title={String(id)}>{id}</HeaderId>
        <HeaderCode title={code}>{code}</HeaderCode>
      </Header>

      <Body>
        {children}
        <ActionButton type="button" onClick={onActionClick}>
          {actionLabel}
        </ActionButton>
      </Body>
    </Container>
  );
}

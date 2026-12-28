import type { ReactElement } from 'react';
import { Card } from '../Card/Card';

interface ProductCardProps {
  id?: string | number;
  code?: string;
  name?: string;
  riskClass?: string;
  status?: string;
  onToggleClick?: () => void;
}

// Exibe o card resumido de um produto com ação de ativar/desativar.
export function ProductCard({
  id = 'ID',
  code = 'Código',
  name = 'Valor',
  riskClass = 'Valor',
  status = 'Valor',
  onToggleClick,
}: ProductCardProps): ReactElement {
  return (
    <Card
      id={id}
      code={code}
      actionLabel="Ativar/Desativar"
      onActionClick={onToggleClick}
    >
      <span>Nome: {name}</span>
      <span>Classe de Risco: {riskClass}</span>
      <span>Status: {status}</span>
    </Card>
  );
}

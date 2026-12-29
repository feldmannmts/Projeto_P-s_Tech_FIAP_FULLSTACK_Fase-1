import type { ReactElement } from 'react';
import type {
  ProductItem,
  ProductStatus,
  RiskClass,
} from '../../types/models';
import { Card } from '../Card/Card';

interface ProductCardProps {
  id?: ProductItem['id'] | string;
  code?: ProductItem['code'];
  name?: ProductItem['name'];
  riskClass?: RiskClass;
  status?: ProductStatus;
  onToggleClick?: () => void;
}

// Exibe o card resumido de um produto com ação de ativar/desativar.
export function ProductCard({
  id = 'ID',
  code = 'Código',
  name = 'Valor',
  riskClass,
  status,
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
      <span>Classe de Risco: {riskClass ?? 'Valor'}</span>
      <span>Status: {status ?? 'Valor'}</span>
    </Card>
  );
}

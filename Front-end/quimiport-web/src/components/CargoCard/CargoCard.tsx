import type { ReactElement } from 'react';
import { Card } from '../Card/Card';

interface CargoCardProps {
  id?: string | number;
  code?: string;
  product?: string;
  status?: string;
  origin?: string;
  destination?: string;
  onDetailsClick?: () => void;
}

// Exibe o card resumido de uma carga com botão para abrir seus detalhes.
export function CargoCard({
  id = 'ID',
  code = 'Código',
  product = 'Valor',
  status = 'Valor',
  origin = 'Valor',
  destination = 'Valor',
  onDetailsClick,
}: CargoCardProps): ReactElement {
  return (
    <Card
      id={id}
      code={code}
      actionLabel="Detalhes"
      onActionClick={onDetailsClick}
    >
      <span>Produto: {product}</span>
      <span>Status: {status}</span>
      <span>Origem: {origin}</span>
      <span>Destino: {destination}</span>
    </Card>
  );
}

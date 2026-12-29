import type { ReactElement } from 'react';
import type { CargoItem, CargoStatus } from '../../types/models';
import { Card } from '../Card/Card';

interface CargoCardProps {
  id?: CargoItem['id'] | string;
  code?: CargoItem['code'];
  product?: CargoItem['product'];
  status?: CargoStatus;
  origin?: CargoItem['origin'];
  destination?: CargoItem['destination'];
  onDetailsClick?: () => void;
}

// Exibe o card resumido de uma carga com botão para abrir seus detalhes.
export function CargoCard({
  id = 'ID',
  code = 'Código',
  product = 'Valor',
  status,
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
      <span>Status: {status ?? 'Valor'}</span>
      <span>Origem: {origin}</span>
      <span>Destino: {destination}</span>
    </Card>
  );
}

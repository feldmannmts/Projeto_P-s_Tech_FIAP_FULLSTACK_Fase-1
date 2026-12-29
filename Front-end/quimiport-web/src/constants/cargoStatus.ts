import type { CargoStatus } from '../types/models';

export const CARGO_STATUSES: readonly CargoStatus[] = [
  'REGISTRADA',
  'EM_ANALISE',
  'LIBERADA',
  'EM_MOVIMENTO',
  'EM_INSPECAO',
  'BLOQUEADA',
  'CANCELADA',
  'FINALIZADA',
];

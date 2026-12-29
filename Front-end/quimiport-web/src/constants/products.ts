import type { ProductItem, ProductStatus, RiskClass } from '../types/models';

export const RISK_CLASSES: readonly RiskClass[] = [
  'NENHUM',
  'CLASSE_1 - Explosivos',
  'CLASSE_2 - Gases',
  'CLASSE_3 - Liquidos Corrosivos',
  'CLASSE_4 - Solidos Corrosivos',
  'CLASSE_5 - Oxidantes',
  'CLASSE_6 - Toxicos/Infectantes',
  'CLASSE_7 - Radioativos',
  'CLASSE_8 - Corrossivos',
  'CLASSE_9 - Outros',
];

export const PRODUCT_STATUSES: readonly ProductStatus[] = [
  'Ativo',
  'Desativado',
];

export const INITIAL_PRODUCTS: ProductItem[] = Array.from(
  { length: 20 },
  (_, index) => ({
    id: index,
    code: `ONU-${1000 + index}`,
    name: `Produto ${index}`,
    riskClass: RISK_CLASSES[index % RISK_CLASSES.length],
    status: PRODUCT_STATUSES[index % PRODUCT_STATUSES.length],
  })
);

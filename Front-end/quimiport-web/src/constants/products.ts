export const RISK_CLASSES = [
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
] as const;

export const PRODUCT_STATUSES = ['Ativo', 'Desativado'] as const;

export type ProductStatus = (typeof PRODUCT_STATUSES)[number];

export interface ProductItem {
  id: number;
  code: string;
  name: string;
  riskClass: (typeof RISK_CLASSES)[number];
  status: ProductStatus;
}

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

import { useState, type ChangeEvent, type ReactElement } from 'react';
import { PageLayout } from '../../components/PageLayout/PageLayout';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { INITIAL_PRODUCTS, PRODUCT_STATUSES } from '../../constants/products';
import type { ProductItem, ProductStatus } from '../../types/models';
import {
  CardsGrid,
  FilterInput,
  FilterSelect,
  FiltersRow,
} from './ListaDeProdutos.styles';

const STATUS_PLACEHOLDER = '__placeholder__';

// Página que lista os produtos cadastrados com filtros e alternância de status.
export function ListaDeProdutos(): ReactElement {
  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [idFilter, setIdFilter] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<
    ProductStatus | typeof STATUS_PLACEHOLDER
  >(STATUS_PLACEHOLDER);

  // Alterna o status do produto selecionado entre Ativo e Desativado.
  function handleToggleProductStatus(id: ProductItem['id']): void {
    setProducts((current) =>
      current.map((product) =>
        product.id === id
          ? {
              ...product,
              status: product.status === 'Ativo' ? 'Desativado' : 'Ativo',
            }
          : product
      )
    );
  }

  // Atualiza o filtro de status e restaura o placeholder quando o filtro é removido.
  function handleStatusFilterChange(
    event: ChangeEvent<HTMLSelectElement>
  ): void {
    const value = (event.target.value || STATUS_PLACEHOLDER) as
      | ProductStatus
      | typeof STATUS_PLACEHOLDER;
    event.target.value = value;
    setStatusFilter(value);
  }

  const trimmedIdFilter = idFilter.trim();
  const activeStatusFilter =
    statusFilter === STATUS_PLACEHOLDER ? '' : statusFilter;
  const filteredProducts = products.filter((product) => {
    const matchesId =
      !trimmedIdFilter || String(product.id) === trimmedIdFilter;
    const matchesStatus =
      !activeStatusFilter || product.status === activeStatusFilter;
    return matchesId && matchesStatus;
  });

  return (
    <PageLayout
      title="Lista de Produtos Cadastrados"
      headerExtra={
        <FiltersRow>
          <FilterInput
            type="text"
            placeholder="Filtro por ID"
            value={idFilter}
            onChange={(event) => setIdFilter(event.target.value)}
          />
          <FilterInput type="text" placeholder="Filtro por Nome" />
          <FilterSelect
            aria-label="Filtro por Status"
            value={statusFilter}
            onChange={handleStatusFilterChange}
          >
            <option value={STATUS_PLACEHOLDER} disabled hidden>
              Filtro por Status
            </option>
            <option value="">Remover Filtro</option>
            {PRODUCT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </FilterSelect>
        </FiltersRow>
      }
    >
      <CardsGrid>
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            code={product.code}
            name={product.name}
            riskClass={product.riskClass}
            status={product.status}
            onToggleClick={() => handleToggleProductStatus(product.id)}
          />
        ))}
      </CardsGrid>
    </PageLayout>
  );
}

import {
  useEffect,
  useState,
  type ChangeEvent,
  type ReactElement,
} from 'react';
import { useLocation } from 'react-router';
import { CargoCard } from '../../components/CargoCard/CargoCard';
import { CargoDetailsModal } from '../../components/CargoDetailsModal/CargoDetailsModal';
import { PageLayout } from '../../components/PageLayout/PageLayout';
import { CARGO_STATUSES } from '../../constants/cargoStatus';
import type {
  CargoItem,
  CargoStatus,
  LoginCredentials,
} from '../../types/models';
import {
  CardsGrid,
  FilterInput,
  FilterSelect,
  FiltersRow,
} from './ListaDeCargas.styles';

const CARGOS: CargoItem[] = Array.from({ length: 20 }, (_, index) => ({
  id: index,
  status: CARGO_STATUSES[index % CARGO_STATUSES.length],
}));

const STATUS_PLACEHOLDER = '__placeholder__';

// Página inicial que lista as cargas cadastradas com filtros e pop-up de detalhes.
export function ListaDeCargas(): ReactElement {
  const location = useLocation();
  const [idFilter, setIdFilter] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<
    CargoStatus | typeof STATUS_PLACEHOLDER
  >(STATUS_PLACEHOLDER);
  const [selectedCargo, setSelectedCargo] = useState<CargoItem | null>(null);

  useEffect(() => {
    const loginState = location.state as LoginCredentials | null;
    if (loginState) {
      console.log('Dados do login:', loginState);
    }
  }, [location.state]);

  // Atualiza o filtro de status e restaura o placeholder quando o filtro é removido.
  function handleStatusFilterChange(
    event: ChangeEvent<HTMLSelectElement>
  ): void {
    const value = (event.target.value || STATUS_PLACEHOLDER) as
      | CargoStatus
      | typeof STATUS_PLACEHOLDER;
    event.target.value = value;
    setStatusFilter(value);
  }

  const trimmedIdFilter = idFilter.trim();
  const activeStatusFilter =
    statusFilter === STATUS_PLACEHOLDER ? '' : statusFilter;
  const filteredCargos = CARGOS.filter((cargo) => {
    const matchesId = !trimmedIdFilter || String(cargo.id) === trimmedIdFilter;
    const matchesStatus =
      !activeStatusFilter || cargo.status === activeStatusFilter;
    return matchesId && matchesStatus;
  });

  return (
    <PageLayout
      title="Lista de Cargas Cadastradas"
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
            {CARGO_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </FilterSelect>
        </FiltersRow>
      }
    >
      <CardsGrid>
        {filteredCargos.map((cargo) => (
          <CargoCard
            key={cargo.id}
            id={cargo.id}
            status={cargo.status}
            onDetailsClick={() => setSelectedCargo(cargo)}
          />
        ))}
      </CardsGrid>

      {selectedCargo && (
        <CargoDetailsModal
          id={selectedCargo.id}
          status={selectedCargo.status}
          onClose={() => setSelectedCargo(null)}
        />
      )}
    </PageLayout>
  );
}

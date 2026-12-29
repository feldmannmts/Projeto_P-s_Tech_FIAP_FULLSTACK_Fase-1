import {
  useEffect,
  useState,
  type ChangeEvent,
  type ReactElement,
} from 'react';
import { useLocation } from 'react-router';
import { getCargos } from '../../api/api_functions';
import { CargoCard } from '../../components/CargoCard/CargoCard';
import { CargoDetailsModal } from '../../components/CargoDetailsModal/CargoDetailsModal';
import { PageLayout } from '../../components/PageLayout/PageLayout';
import { CARGO_STATUSES } from '../../constants/cargoStatus';
import type {
  AuthResponse,
  CargoItem,
  CargoStatus,
} from '../../types/models';
import {
  CardsGrid,
  FeedbackMessage,
  FilterInput,
  FilterSelect,
  FiltersRow,
} from './ListaDeCargas.styles';

const STATUS_PLACEHOLDER = '__placeholder__';

// Página inicial que lista as cargas cadastradas via API com filtros e pop-up de detalhes.
export function ListaDeCargas(): ReactElement {
  const location = useLocation();
  const [cargos, setCargos] = useState<CargoItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [idFilter, setIdFilter] = useState<string>('');
  const [nameFilter, setNameFilter] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<
    CargoStatus | typeof STATUS_PLACEHOLDER
  >(STATUS_PLACEHOLDER);
  const [selectedCargo, setSelectedCargo] = useState<CargoItem | null>(null);

  useEffect(() => {
    const authState = location.state as AuthResponse | null;
    if (authState?.usuario) {
      console.log('Usuário autenticado:', authState.usuario);
    }
  }, [location.state]);

  useEffect(() => {
    let isMounted = true;

    async function loadCargos(): Promise<void> {
      try {
        setIsLoading(true);
        setErrorMessage('');
        const data = await getCargos();
        if (isMounted) {
          setCargos(data);
        }
      } catch (error) {
        if (isMounted) {
          const message =
            error instanceof Error
              ? error.message
              : 'Erro ao carregar a lista de cargas.';
          setErrorMessage(message);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadCargos();

    return () => {
      isMounted = false;
    };
  }, []);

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

  const trimmedIdFilter = idFilter.trim().toLowerCase();
  const trimmedNameFilter = nameFilter.trim().toLowerCase();
  const activeStatusFilter =
    statusFilter === STATUS_PLACEHOLDER ? '' : statusFilter;

  const filteredCargos = cargos.filter((cargo) => {
    const matchesId =
      !trimmedIdFilter ||
      String(cargo.id).toLowerCase().includes(trimmedIdFilter);
    const matchesName =
      !trimmedNameFilter ||
      (cargo.code ?? '').toLowerCase().includes(trimmedNameFilter) ||
      (cargo.product ?? '').toLowerCase().includes(trimmedNameFilter);
    const matchesStatus =
      !activeStatusFilter || cargo.status === activeStatusFilter;
    return matchesId && matchesName && matchesStatus;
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
          <FilterInput
            type="text"
            placeholder="Filtro por Nome"
            value={nameFilter}
            onChange={(event) => setNameFilter(event.target.value)}
          />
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
      {isLoading && (
        <FeedbackMessage>Carregando cargas cadastradas...</FeedbackMessage>
      )}

      {!isLoading && errorMessage && (
        <FeedbackMessage $error role="alert">
          {errorMessage}
        </FeedbackMessage>
      )}

      {!isLoading && !errorMessage && filteredCargos.length === 0 && (
        <FeedbackMessage>Nenhuma carga encontrada.</FeedbackMessage>
      )}

      {!isLoading && !errorMessage && filteredCargos.length > 0 && (
        <CardsGrid>
          {filteredCargos.map((cargo) => (
            <CargoCard
              key={cargo.id}
              id={cargo.id}
              code={cargo.code}
              product={cargo.product}
              status={cargo.status}
              origin={cargo.origin}
              destination={cargo.destination}
              onDetailsClick={() => setSelectedCargo(cargo)}
            />
          ))}
        </CardsGrid>
      )}

      {selectedCargo && (
        <CargoDetailsModal
          id={selectedCargo.id}
          code={selectedCargo.code}
          product={selectedCargo.product}
          status={selectedCargo.status}
          quantity={selectedCargo.quantity}
          unit={selectedCargo.unit}
          origin={selectedCargo.origin}
          destination={selectedCargo.destination}
          entryDate={selectedCargo.entryDate}
          createdAt={selectedCargo.createdAt}
          updatedAt={selectedCargo.updatedAt}
          responsibleUser={selectedCargo.responsibleUser}
          products={selectedCargo.products}
          documents={selectedCargo.documents}
          history={selectedCargo.history}
          onClose={() => setSelectedCargo(null)}
        />
      )}
    </PageLayout>
  );
}

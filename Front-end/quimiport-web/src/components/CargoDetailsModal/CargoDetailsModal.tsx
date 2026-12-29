import { useState, type ReactElement } from 'react';
import { CARGO_STATUSES } from '../../constants/cargoStatus';
import type {
  CargoDetailsTab,
  CargoDocument,
  CargoHistoryEntry,
  CargoItem,
  CargoResponsible,
  CargoStatus,
  ProductItem,
} from '../../types/models';
import {
  CloseButton,
  EmptyTableMessage,
  FieldLabel,
  Header,
  HeaderId,
  HeaderTitle,
  InfoField,
  InfoGrid,
  InfoInput,
  InfoRow,
  InfoSection,
  Modal,
  Overlay,
  StatusSelect,
  TabButton,
  TableBody,
  TableDataRow,
  TableDescCell,
  TableHeaderRow,
  TableIdCell,
  TableWrapper,
  TabsRow,
  UpdateButton,
} from './CargoDetailsModal.styles';

const TAB_COLUMNS: Record<CargoDetailsTab, string> = {
  produtos: 'Produto',
  documentos: 'Documento',
  historico: 'Atualização',
};

interface CargoDetailsModalProps {
  id?: CargoItem['id'];
  code?: CargoItem['code'];
  product?: CargoItem['product'];
  status?: CargoStatus | '';
  quantity?: CargoItem['quantity'];
  unit?: CargoItem['unit'];
  origin?: CargoItem['origin'];
  destination?: CargoItem['destination'];
  entryDate?: CargoItem['entryDate'];
  createdAt?: CargoItem['createdAt'];
  updatedAt?: CargoItem['updatedAt'];
  responsibleUser?: CargoResponsible;
  products?: ProductItem[];
  documents?: CargoDocument[];
  history?: CargoHistoryEntry[];
  onClose: () => void;
}

// Formata datas ISO retornadas pela API para o padrão brasileiro.
function formatDate(value?: string): string {
  if (!value) {
    return '-';
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return value;
  }

  return parsed.toLocaleString('pt-BR');
}

// Exibe o pop-up com detalhes completos da carga, seleção de status e tabela de abas.
export function CargoDetailsModal({
  id = 'ID',
  code = 'CÓDIGO DA CARGA',
  product = '-',
  status = '',
  quantity,
  unit = '-',
  origin = 'ORIGEM DA CARGA',
  destination = 'DESTINO DA CARGA',
  entryDate,
  createdAt,
  updatedAt,
  responsibleUser,
  products = [],
  documents = [],
  history = [],
  onClose,
}: CargoDetailsModalProps): ReactElement {
  const [activeTab, setActiveTab] = useState<CargoDetailsTab>('produtos');

  const responsibleLabel = responsibleUser
    ? `${responsibleUser.nome} (${responsibleUser.email})`
    : '-';

  const quantityLabel = quantity !== undefined ? String(quantity) : '-';

  // Monta as linhas da tabela conforme a aba selecionada.
  function renderTabRows(): ReactElement {
    if (activeTab === 'produtos') {
      if (products.length === 0) {
        return (
          <EmptyTableMessage>
            Nenhum produto associado a esta carga.
          </EmptyTableMessage>
        );
      }

      return (
        <>
          {products.map((item) => (
            <TableDataRow key={item.id}>
              <TableIdCell title={String(item.id)}>{item.id}</TableIdCell>
              <TableDescCell>
                {item.name} — {item.code} ({item.riskClass})
              </TableDescCell>
            </TableDataRow>
          ))}
        </>
      );
    }

    if (activeTab === 'documentos') {
      if (documents.length === 0) {
        return (
          <EmptyTableMessage>
            Nenhum documento cadastrado para esta carga.
          </EmptyTableMessage>
        );
      }

      return (
        <>
          {documents.map((doc) => (
            <TableDataRow key={doc.id}>
              <TableIdCell title={String(doc.id)}>{doc.id}</TableIdCell>
              <TableDescCell>
                {doc.name}
                {doc.description ? ` — ${doc.description}` : ''} [
                {doc.validated ? 'Validado' : 'Pendente'}]
              </TableDescCell>
            </TableDataRow>
          ))}
        </>
      );
    }

    if (history.length === 0) {
      return (
        <EmptyTableMessage>
          Nenhuma atualização registrada no histórico.
        </EmptyTableMessage>
      );
    }

    return (
      <>
        {history.map((entry) => (
          <TableDataRow key={entry.id}>
            <TableIdCell title={String(entry.id)}>{entry.id}</TableIdCell>
            <TableDescCell>
              {formatDate(entry.date)} — {entry.previousStatus ?? '-'} →{' '}
              {entry.newStatus ?? '-'}: {entry.description}
            </TableDescCell>
          </TableDataRow>
        ))}
      </>
    );
  }

  return (
    <Overlay onClick={onClose}>
      <Modal onClick={(event) => event.stopPropagation()}>
        <Header>
          <HeaderId title={String(id)}>{id}</HeaderId>
          <HeaderTitle>Detalhes da Carga: {code}</HeaderTitle>
          <CloseButton
            type="button"
            aria-label="Fechar detalhes"
            onClick={onClose}
          >
            X
          </CloseButton>
        </Header>

        <InfoSection>
          <InfoRow>
            <FieldLabel>Status atual:</FieldLabel>
            <StatusSelect key={status} defaultValue={status}>
              <option value="" disabled>
                STATUS DA CARGA
              </option>
              {CARGO_STATUSES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </StatusSelect>
            <UpdateButton type="button">Alterar</UpdateButton>
          </InfoRow>

          <InfoGrid>
            <InfoField>
              <FieldLabel>Produto:</FieldLabel>
              <InfoInput type="text" value={product} disabled />
            </InfoField>

            <InfoField>
              <FieldLabel>Responsável Técnico:</FieldLabel>
              <InfoInput type="text" value={responsibleLabel} disabled />
            </InfoField>

            <InfoField>
              <FieldLabel>Quantidade:</FieldLabel>
              <InfoInput type="text" value={quantityLabel} disabled />
            </InfoField>

            <InfoField>
              <FieldLabel>Unidade de Medida:</FieldLabel>
              <InfoInput type="text" value={unit} disabled />
            </InfoField>

            <InfoField>
              <FieldLabel>Origem:</FieldLabel>
              <InfoInput type="text" value={origin} disabled />
            </InfoField>

            <InfoField>
              <FieldLabel>Destino:</FieldLabel>
              <InfoInput type="text" value={destination} disabled />
            </InfoField>

            <InfoField>
              <FieldLabel>Data de Entrada:</FieldLabel>
              <InfoInput type="text" value={formatDate(entryDate)} disabled />
            </InfoField>

            <InfoField>
              <FieldLabel>Data de Criação:</FieldLabel>
              <InfoInput type="text" value={formatDate(createdAt)} disabled />
            </InfoField>

            <InfoField>
              <FieldLabel>Última Atualização:</FieldLabel>
              <InfoInput type="text" value={formatDate(updatedAt)} disabled />
            </InfoField>
          </InfoGrid>
        </InfoSection>

        <TableWrapper>
          <TabsRow>
            <TabButton
              type="button"
              $active={activeTab === 'produtos'}
              onClick={() => setActiveTab('produtos')}
            >
              Produtos Carregados
            </TabButton>
            <TabButton
              type="button"
              $active={activeTab === 'documentos'}
              onClick={() => setActiveTab('documentos')}
            >
              Documentos da Carga
            </TabButton>
            <TabButton
              type="button"
              $active={activeTab === 'historico'}
              onClick={() => setActiveTab('historico')}
            >
              Histórico de Atualizações
            </TabButton>
          </TabsRow>

          <TableHeaderRow>
            <TableIdCell>ID</TableIdCell>
            <TableDescCell>{TAB_COLUMNS[activeTab]}</TableDescCell>
          </TableHeaderRow>

          <TableBody>{renderTabRows()}</TableBody>
        </TableWrapper>
      </Modal>
    </Overlay>
  );
}

import { useState, type ReactElement } from 'react';
import { CARGO_STATUSES } from '../../constants/cargoStatus';
import type {
  CargoDetailsTab,
  CargoItem,
  CargoStatus,
} from '../../types/models';
import {
  CloseButton,
  FieldLabel,
  Header,
  HeaderId,
  HeaderTitle,
  InfoInput,
  InfoRow,
  InfoSection,
  Modal,
  Overlay,
  StatusSelect,
  TabButton,
  TableBody,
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
  id?: CargoItem['id'] | string;
  code?: CargoItem['code'];
  status?: CargoStatus | '';
  origin?: CargoItem['origin'];
  destination?: CargoItem['destination'];
  onClose: () => void;
}

// Exibe o pop-up com detalhes da carga, seleção de status e tabela de abas.
export function CargoDetailsModal({
  id = 'ID',
  code = 'CÓDIGO DA CARGA',
  status = '',
  origin = 'ORIGEM DA CARGA',
  destination = 'DESTINO DA CARGA',
  onClose,
}: CargoDetailsModalProps): ReactElement {
  const [activeTab, setActiveTab] = useState<CargoDetailsTab>('produtos');

  return (
    <Overlay onClick={onClose}>
      <Modal onClick={(event) => event.stopPropagation()}>
        <Header>
          <HeaderId>{id}</HeaderId>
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
            <StatusSelect defaultValue={status}>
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

          <InfoRow>
            <FieldLabel>Origem:</FieldLabel>
            <InfoInput type="text" value={origin} disabled />
          </InfoRow>

          <InfoRow>
            <FieldLabel>Destino:</FieldLabel>
            <InfoInput type="text" value={destination} disabled />
          </InfoRow>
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

          <TableBody />
        </TableWrapper>
      </Modal>
    </Overlay>
  );
}

import styled from 'styled-components';
import { Button } from '../../components/Button/Button';
import { breakpoints } from '../../styles/breakpoints';

export const HeaderActions = styled.div`
  display: flex;
  gap: 2rem;

  @media (max-width: ${breakpoints.tablet}) {
    gap: 0.75rem;
  }
`;

export const HeaderButton = styled(Button)`
  && {
    width: 220px;

    @media (max-width: ${breakpoints.tablet}) {
      flex: 1;
      width: auto;
      max-width: 220px;
    }
  }
`;

export const Form = styled.form`
  max-width: 760px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const FieldsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem 2.5rem;

  @media (max-width: ${breakpoints.laptop}) {
    gap: 1rem 1.5rem;
  }

  @media (max-width: ${breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

export const ProductsTableBox = styled.div`
  border: 1px solid #9a9a9a;
  display: flex;
  flex-direction: column;
`;

export const ProductsTableHeader = styled.div`
  padding: 0.45rem 0.75rem;
  border-bottom: 1px solid #9a9a9a;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #ffffff;
  font-size: 0.95rem;
`;

export const ProductsTableBody = styled.div`
  max-height: calc(100vh - 510px);
  min-height: 150px;
  overflow: auto;

  @media (max-width: ${breakpoints.tablet}) {
    max-height: 260px;
  }
`;

export const ProductsTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  color: #ffffff;
  font-size: 0.85rem;

  th,
  td {
    padding: 0.45rem 0.65rem;
    text-align: left;
    border-bottom: 1px solid #5a5a5a;
    white-space: nowrap;
  }

  thead th {
    position: sticky;
    top: 0;
    background-color: #2b2b2b;
    font-weight: 600;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  th:first-child,
  td:first-child {
    text-align: center;
  }
`;

export const ProductCheckbox = styled.input.attrs({ type: 'checkbox' })`
  width: 16px;
  height: 16px;
  accent-color: #445c0a;
  cursor: pointer;
`;

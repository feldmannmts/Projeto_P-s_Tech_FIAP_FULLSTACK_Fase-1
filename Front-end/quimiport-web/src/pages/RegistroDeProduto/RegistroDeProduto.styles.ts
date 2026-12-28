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
  max-width: 680px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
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

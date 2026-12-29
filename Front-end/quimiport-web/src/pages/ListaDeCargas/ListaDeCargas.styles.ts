import styled from 'styled-components';
import { Input } from '../../components/Input/Input';
import { Select } from '../../components/Select/Select';
import { breakpoints } from '../../styles/breakpoints';

export const FiltersRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;

  @media (max-width: ${breakpoints.laptop}) {
    gap: 0.75rem;
  }

  @media (max-width: ${breakpoints.mobile}) {
    flex-direction: column;
    gap: 0.6rem;
  }
`;

export const FilterInput = styled(Input)`
  && {
    width: 175px;
    padding: 0.35rem 0.5rem;
    font-size: 0.9rem;

    @media (max-width: ${breakpoints.laptop}) {
      width: 160px;
    }

    @media (max-width: ${breakpoints.mobile}) {
      width: 100%;
    }
  }
`;

export const FilterSelect = styled(Select)`
  && {
    width: 190px;
    padding: 0.35rem 0.5rem;
    font-size: 0.9rem;

    @media (max-width: ${breakpoints.laptop}) {
      width: 175px;
    }

    @media (max-width: ${breakpoints.mobile}) {
      width: 100%;
    }
  }
`;

export const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 230px));
  gap: 1.75rem;

  @media (max-width: ${breakpoints.laptop}) {
    grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
    gap: 1.25rem;
  }

  @media (max-width: ${breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

export const FeedbackMessage = styled.p<{ $error?: boolean }>`
  color: ${({ $error }) => ($error ? '#ff6b6b' : '#ffffff')};
  font-size: 1rem;
  padding: 1rem 0;
`;

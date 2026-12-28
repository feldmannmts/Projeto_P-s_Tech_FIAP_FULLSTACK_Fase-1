import styled from 'styled-components';
import { breakpoints } from '../../styles/breakpoints';

export const Title = styled.h1<{ $size: 'sm' | 'lg' }>`
  color: #111111;
  font-size: ${({ $size }) => ($size === 'sm' ? '1.75rem' : '3.5rem')};
  font-weight: 400;
  line-height: ${({ $size }) => ($size === 'sm' ? '1.1' : '1.15')};
  display: flex;
  flex-direction: column;

  @media (max-width: ${breakpoints.laptop}) {
    font-size: ${({ $size }) => ($size === 'sm' ? '1.55rem' : '2.75rem')};
  }

  @media (max-width: ${breakpoints.tablet}) {
    font-size: ${({ $size }) => ($size === 'sm' ? '1.55rem' : '2.25rem')};
  }
`;

export const SecondLine = styled.span`
  margin-left: 2.3ch;
`;

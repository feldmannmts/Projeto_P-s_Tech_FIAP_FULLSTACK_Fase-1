import styled from 'styled-components';

const VARIANTS = {
  primary: {
    background: '#477f9d',
    hover: '#5592b3',
  },
  danger: {
    background: '#782316',
    hover: '#962d1d',
  },
};

export const StyledButton = styled.button<{
  $variant: 'primary' | 'danger';
  $size: 'md' | 'lg';
}>`
  width: 100%;
  padding: 0.55rem 1rem;
  border: none;
  border-radius: 14px;
  background-color: ${({ $variant }) => VARIANTS[$variant].background};
  color: #000000;
  font-size: ${({ $size }) => ($size === 'lg' ? '1.4rem' : '1rem')};
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: ${({ $variant }) => VARIANTS[$variant].hover};
  }
`;

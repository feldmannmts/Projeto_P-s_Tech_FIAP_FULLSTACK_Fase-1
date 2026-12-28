import styled from 'styled-components';

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
`;

export const Label = styled.label`
  color: #ffffff;
  font-size: 0.95rem;
`;

export const StyledInput = styled.input`
  width: 100%;
  padding: 0.45rem 0.5rem;
  border: none;
  background-color: #d9d9d9;
  color: #1a1a1a;
  font-size: 0.95rem;

  &::placeholder {
    color: #2b2b2b;
  }
`;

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

export const StyledTextarea = styled.textarea`
  width: 100%;
  padding: 0 0.5rem;
  border: 1px solid #111111;
  background-color: #d9d9d9;
  background-image: repeating-linear-gradient(
    to bottom,
    transparent 0,
    transparent calc(1.75rem - 1px),
    #9a9a9a calc(1.75rem - 1px),
    #9a9a9a 1.75rem
  );
  background-attachment: local;
  color: #1a1a1a;
  font-family: inherit;
  font-size: 0.95rem;
  line-height: 1.75rem;
  resize: vertical;
`;

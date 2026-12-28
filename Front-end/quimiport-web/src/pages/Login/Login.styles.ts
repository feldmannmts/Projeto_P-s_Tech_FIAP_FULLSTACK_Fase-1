import { Link } from 'react-router';
import styled from 'styled-components';
import { Button } from '../../components/Button/Button';

export const Form = styled.form`
  width: 100%;
  max-width: 280px;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

export const SubmitButton = styled(Button)`
  margin-top: 1.75rem;
`;

export const CreateAccountLink = styled(Link)`
  align-self: center;
  color: #7ca81d;
  font-size: 0.95rem;
  text-decoration: underline;
  transition: color 0.2s ease;

  &:hover {
    color: #95ca24;
  }
`;

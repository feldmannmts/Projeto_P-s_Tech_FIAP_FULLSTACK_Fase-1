import styled from 'styled-components';

export const Container = styled.article`
  background-color: #d9d9d9;
  color: #111111;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

export const Header = styled.div`
  display: flex;
  border-bottom: 1px solid #4a4a4a;
`;

export const HeaderId = styled.span`
  min-width: 56px;
  max-width: 96px;
  padding: 0.45rem 0.75rem;
  border-right: 1px solid #4a4a4a;
  font-size: 1rem;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const HeaderCode = styled.span`
  flex: 1;
  min-width: 0;
  padding: 0.45rem 0.65rem;
  font-size: 1rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const Body = styled.div`
  flex: 1;
  padding: 0.75rem 0.75rem 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 0.95rem;

  & > span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

export const ActionButton = styled.button`
  margin-top: auto;
  width: 100%;
  padding: 0.45rem 0.75rem;
  border: none;
  border-radius: 14px;
  background-color: #445c0a;
  color: #ffffff;
  font-size: 0.75rem;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #55730d;
  }
`;

import styled from 'styled-components';
import { breakpoints } from '../../styles/breakpoints';
import { Button } from '../Button/Button';

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  z-index: 1000;

  @media (max-width: ${breakpoints.tablet}) {
    padding: 0.75rem;
  }
`;

export const Modal = styled.div`
  width: 100%;
  max-width: 680px;
  max-height: 90dvh;
  background-color: #d9d9d9;
  color: #111111;
  border: 2px solid #000000;
  border-radius: 10px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`;

export const Header = styled.div`
  display: flex;
  align-items: stretch;
  border-bottom: 1px solid #4a4a4a;
`;

export const HeaderId = styled.span`
  padding: 0.45rem 1.25rem;
  border-right: 1px solid #4a4a4a;
  font-size: 1.75rem;
  display: flex;
  align-items: center;

  @media (max-width: ${breakpoints.mobile}) {
    padding: 0.4rem 0.75rem;
    font-size: 1.25rem;
  }
`;

export const HeaderTitle = styled.h3`
  flex: 1;
  padding: 0.5rem 1rem;
  font-size: 1.15rem;
  font-weight: 400;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;

  @media (max-width: ${breakpoints.mobile}) {
    padding: 0.4rem 0.5rem;
    font-size: 0.95rem;
  }
`;

export const CloseButton = styled.button`
  align-self: center;
  margin-right: 0.6rem;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 6px;
  background-color: #782316;
  color: #000000;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.15s ease;

  &:hover {
    background-color: #962d1d;
    transform: scale(1.06);
  }
`;

export const InfoSection = styled.div`
  padding: 0.85rem 1rem;
  border-bottom: 1px solid #4a4a4a;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;

  @media (max-width: ${breakpoints.mobile}) {
    padding: 0.75rem;
  }
`;

export const InfoRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.6rem;
  font-size: 1rem;

  @media (max-width: ${breakpoints.mobile}) {
    font-size: 0.9rem;
  }
`;

export const FieldLabel = styled.span`
  min-width: 95px;

  @media (max-width: ${breakpoints.mobile}) {
    min-width: 100%;
  }
`;

export const StatusSelect = styled.select`
  width: 220px;
  padding: 0.25rem 0.5rem;
  border: 1px solid #4a4a4a;
  background-color: #d9d9d9;
  color: #111111;
  font-size: 0.9rem;

  @media (max-width: ${breakpoints.mobile}) {
    flex: 1;
    width: auto;
    min-width: 0;
  }
`;

export const UpdateButton = styled(Button)`
  && {
    width: auto;
    padding: 0.3rem 1rem;
    font-size: 0.9rem;
  }
`;

export const InfoInput = styled.input`
  width: 220px;
  padding: 0.25rem 0.5rem;
  border: 1px solid #4a4a4a;
  background-color: #d9d9d9;
  color: #111111;
  font-size: 0.9rem;

  &:disabled {
    opacity: 1;
    cursor: default;
  }

  @media (max-width: ${breakpoints.mobile}) {
    width: 100%;
  }
`;

export const TableWrapper = styled.div`
  margin: 0 0.85rem 0.85rem;
  border: 1px solid #4a4a4a;
  border-top: none;
  display: flex;
  flex-direction: column;

  @media (max-width: ${breakpoints.mobile}) {
    margin: 0 0.5rem 0.75rem;
  }
`;

export const TabsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-bottom: 1px solid #4a4a4a;

  @media (max-width: ${breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

export const TabButton = styled.button<{ $active: boolean }>`
  padding: 0.45rem 0.5rem;
  border: none;
  border-right: 1px solid #4a4a4a;
  background-color: ${({ $active }) => ($active ? '#bdbdbd' : 'transparent')};
  color: #111111;
  font-size: 0.85rem;
  font-weight: ${({ $active }) => ($active ? 600 : 400)};
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:last-child {
    border-right: none;
  }

  &:hover {
    background-color: #c8c8c8;
  }

  @media (max-width: ${breakpoints.mobile}) {
    border-right: none;
    border-bottom: 1px solid #4a4a4a;

    &:last-child {
      border-bottom: none;
    }
  }
`;

export const TableHeaderRow = styled.div`
  display: flex;
  border-bottom: 1px solid #4a4a4a;
  font-size: 0.85rem;
`;

export const TableIdCell = styled.span`
  width: 56px;
  padding: 0.35rem 0.5rem;
  border-right: 1px solid #4a4a4a;
`;

export const TableDescCell = styled.span`
  flex: 1;
  padding: 0.35rem 0.6rem;
`;

export const TableBody = styled.div`
  min-height: 170px;
  max-height: 240px;
  overflow-y: auto;

  @media (max-width: ${breakpoints.mobile}) {
    min-height: 120px;
    max-height: 180px;
  }
`;

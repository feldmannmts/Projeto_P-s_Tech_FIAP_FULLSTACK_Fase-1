import styled from 'styled-components';
import { breakpoints } from '../../styles/breakpoints';

export const PageContainer = styled.div`
  display: flex;
  height: 100vh;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
`;

export const MainContent = styled.main`
  flex: 1;
  min-width: 0;
  background-color: #353535;
  display: flex;
  flex-direction: column;
`;

export const Header = styled.header`
  flex-shrink: 0;
  min-height: 150px;
  padding: 1.75rem 2.5rem 1.25rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1rem;
  border-bottom: 1px solid #6e261d;

  @media (max-width: ${breakpoints.laptop}) {
    padding: 1.25rem 1.5rem;
  }

  @media (max-width: ${breakpoints.tablet}) {
    min-height: auto;
    padding: 1rem 1.25rem;
    gap: 0.85rem;
  }
`;

export const HeaderTop = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const MenuButton = styled.button`
  display: none;
  padding: 0.35rem 0.6rem;
  border: 1px solid #6e261d;
  border-radius: 6px;
  background-color: #445c0a;
  color: #ffffff;
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;

  @media (max-width: ${breakpoints.tablet}) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
`;

export const PageTitle = styled.h2`
  color: #ffffff;
  font-size: 2rem;
  font-weight: 400;

  @media (max-width: ${breakpoints.laptop}) {
    font-size: 1.65rem;
  }

  @media (max-width: ${breakpoints.tablet}) {
    font-size: 1.35rem;
  }
`;

export const Content = styled.section`
  flex: 1;
  overflow-y: auto;
  padding: 2rem 2.5rem;

  @media (max-width: ${breakpoints.laptop}) {
    padding: 1.5rem;
  }

  @media (max-width: ${breakpoints.tablet}) {
    padding: 1.25rem;
  }
`;

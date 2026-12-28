import { Link } from 'react-router';
import styled from 'styled-components';
import { breakpoints } from '../../styles/breakpoints';

export const SidebarOverlay = styled.div<{ $isOpen: boolean }>`
  display: none;

  @media (max-width: ${breakpoints.tablet}) {
    display: ${({ $isOpen }) => ($isOpen ? 'block' : 'none')};
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.55);
    z-index: 800;
  }
`;

export const SidebarContainer = styled.aside<{ $isOpen: boolean }>`
  flex: 0 0 210px;
  background-color: #445c0a;
  display: flex;
  flex-direction: column;

  @media (max-width: ${breakpoints.laptop}) {
    flex: 0 0 185px;
  }

  @media (max-width: ${breakpoints.tablet}) {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    width: 220px;
    z-index: 900;
    transform: translateX(${({ $isOpen }) => ($isOpen ? '0' : '-100%')});
    transition: transform 0.2s ease;
  }
`;

export const SidebarHeader = styled.div`
  min-height: 150px;
  padding: 1.25rem 1rem 0.75rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #6e261d;

  @media (max-width: ${breakpoints.tablet}) {
    min-height: 120px;
  }
`;

export const SectionLabel = styled.p`
  color: #111111;
  font-size: 0.95rem;
  text-align: center;
  line-height: 1.2;
`;

export const Nav = styled.nav`
  padding: 1rem 1.15rem;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  overflow-y: auto;
`;

export const NavLink = styled(Link)`
  color: #ffffff;
  font-size: 0.95rem;
  text-decoration: none;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.8;
    text-decoration: underline;
  }
`;

export const SidebarFooter = styled.div`
  margin-top: auto;
  padding: 0.75rem 1.15rem 1.25rem;
`;

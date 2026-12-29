import type { ReactElement } from 'react';
import { useNavigate } from 'react-router';
import { BrandLogo } from '../BrandLogo/BrandLogo';
import { Button } from '../Button/Button';
import {
  Nav,
  NavLink,
  SectionLabel,
  SidebarContainer,
  SidebarFooter,
  SidebarHeader,
  SidebarOverlay,
} from './Sidebar.styles';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

// Renderiza a barra lateral de navegação e o botão para sair da conta.
export function Sidebar({
  isOpen = false,
  onClose,
}: SidebarProps): ReactElement {
  const navigate = useNavigate();

  // Encerra a sessão local e retorna para a tela de login.
  function handleLogout(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
    navigate('/');
  }

  return (
    <>
      <SidebarOverlay $isOpen={isOpen} onClick={onClose} />

      <SidebarContainer $isOpen={isOpen}>
        <SidebarHeader>
          <BrandLogo size="sm" />
          <SectionLabel>
            Páginas
            <br />
            Disponíveis
          </SectionLabel>
        </SidebarHeader>

        <Nav>
          <NavLink to="/cargas" onClick={onClose}>
            Lista de Cargas
          </NavLink>
          <NavLink to="/produtos" onClick={onClose}>
            Lista de Produtos
          </NavLink>
          <NavLink to="/registrar-carga" onClick={onClose}>
            Registrar Carga
          </NavLink>
          <NavLink to="/registrar-produto" onClick={onClose}>
            Registrar Produto
          </NavLink>
        </Nav>

        <SidebarFooter>
          <Button type="button" variant="danger" onClick={handleLogout}>
            Sair
          </Button>
        </SidebarFooter>
      </SidebarContainer>
    </>
  );
}

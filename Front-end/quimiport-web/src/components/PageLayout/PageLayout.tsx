import { useState, type ReactElement, type ReactNode } from 'react';
import { Sidebar } from '../Sidebar/Sidebar';
import {
  Content,
  Header,
  HeaderTop,
  MainContent,
  MenuButton,
  PageContainer,
  PageTitle,
} from './PageLayout.styles';

interface PageLayoutProps {
  title: string;
  headerExtra?: ReactNode;
  children: ReactNode;
}

// Estrutura padrão das páginas internas com sidebar, cabeçalho fixo e conteúdo rolável.
export function PageLayout({
  title,
  headerExtra,
  children,
}: PageLayoutProps): ReactElement {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  return (
    <PageContainer>
      <Sidebar isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <MainContent>
        <Header>
          <HeaderTop>
            <MenuButton
              type="button"
              aria-label="Abrir menu"
              onClick={() => setIsMenuOpen(true)}
            >
              ☰
            </MenuButton>
            <PageTitle>{title}</PageTitle>
          </HeaderTop>
          {headerExtra}
        </Header>

        <Content>{children}</Content>
      </MainContent>
    </PageContainer>
  );
}

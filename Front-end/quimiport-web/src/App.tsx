import type { ReactElement } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import { Cadastro } from './pages/Cadastro/Cadastro';
import { ListaDeCargas } from './pages/ListaDeCargas/ListaDeCargas';
import { ListaDeProdutos } from './pages/ListaDeProdutos/ListaDeProdutos';
import { Login } from './pages/Login/Login';
import { RegistroDeCarga } from './pages/RegistroDeCarga/RegistroDeCarga';
import { RegistroDeProduto } from './pages/RegistroDeProduto/RegistroDeProduto';
import { GlobalStyle } from './styles/GlobalStyle';

// Configura o estilo global e as rotas da aplicação.
export function App(): ReactElement {
  return (
    <BrowserRouter>
      <GlobalStyle />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/cargas" element={<ListaDeCargas />} />
        <Route path="/produtos" element={<ListaDeProdutos />} />
        <Route path="/registrar-carga" element={<RegistroDeCarga />} />
        <Route path="/registrar-produto" element={<RegistroDeProduto />} />
      </Routes>
    </BrowserRouter>
  );
}

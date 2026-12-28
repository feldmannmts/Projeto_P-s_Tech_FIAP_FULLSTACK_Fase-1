import type { ReactElement } from 'react';
import { useNavigate } from 'react-router';
import { AuthLayout } from '../../components/AuthLayout/AuthLayout';
import { Button } from '../../components/Button/Button';
import { Input } from '../../components/Input/Input';
import { Select } from '../../components/Select/Select';
import { Actions, Form } from './Cadastro.styles';

// Página de cadastro de novos usuários com seleção de cargo e retorno ao login.
export function Cadastro(): ReactElement {
  const navigate = useNavigate();

  return (
    <AuthLayout title="Cadastro">
      <Form>
        <Input
          id="email"
          type="email"
          label="Email:"
          placeholder="Digite seu Email..."
        />

        <Input
          id="fullName"
          type="text"
          label="Nome Completo:"
          placeholder="Digite seu Nome Completo..."
        />

        <Select id="role" label="Cargo:" defaultValue="">
          <option value="" disabled>
            Selecione um cargo...
          </option>
          <option value="0">Despachante</option>
          <option value="1">Operador Portuário</option>
          <option value="2">Inspetor de Qualidade</option>
          <option value="3">Responsável Técnico</option>
          <option value="4">Gestor Operacional</option>
          <option value="5">Administrador</option>
        </Select>

        <Input
          id="password"
          type="password"
          label="Senha:"
          placeholder="Digite sua Senha"
        />

        <Input
          id="confirmPassword"
          type="password"
          label="Confirme a Senha:"
          placeholder="Digite a sua Senha"
        />

        <Actions>
          <Button type="submit">Cadastrar</Button>
          <Button type="button" variant="danger" onClick={() => navigate('/')}>
            Cancelar
          </Button>
        </Actions>
      </Form>
    </AuthLayout>
  );
}

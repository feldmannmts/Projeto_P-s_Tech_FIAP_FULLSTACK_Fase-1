import type { ReactElement } from 'react';
import { useNavigate } from 'react-router';
import { AuthLayout } from '../../components/AuthLayout/AuthLayout';
import { Button } from '../../components/Button/Button';
import { Input } from '../../components/Input/Input';
import { Select } from '../../components/Select/Select';
import type { UserRoleOption } from '../../types/models';
import { Actions, Form } from './Cadastro.styles';

const USER_ROLES: readonly UserRoleOption[] = [
  { value: 0, label: 'Despachante' },
  { value: 1, label: 'Operador Portuário' },
  { value: 2, label: 'Inspetor de Qualidade' },
  { value: 3, label: 'Responsável Técnico' },
  { value: 4, label: 'Gestor Operacional' },
  { value: 5, label: 'Administrador' },
];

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
          {USER_ROLES.map((role) => (
            <option key={role.value} value={role.value}>
              {role.label}
            </option>
          ))}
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

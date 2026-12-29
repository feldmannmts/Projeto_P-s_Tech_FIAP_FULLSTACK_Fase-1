import { useState, type FormEvent, type ReactElement } from 'react';
import { useNavigate } from 'react-router';
import { AuthLayout } from '../../components/AuthLayout/AuthLayout';
import { Input } from '../../components/Input/Input';
import type { LoginCredentials } from '../../types/models';
import { CreateAccountLink, Form, SubmitButton } from './Login.styles';

// Página de login que valida o preenchimento dos campos e redireciona para a lista de cargas.
export function Login(): ReactElement {
  const navigate = useNavigate();
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  // Valida os campos preenchidos e navega para a página inicial enviando os dados de login.
  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      return;
    }

    const credentials: LoginCredentials = { email, password };
    navigate('/cargas', { state: credentials });
  }

  return (
    <AuthLayout title="Login">
      <Form onSubmit={handleSubmit}>
        <Input
          id="email"
          type="email"
          label="Email:"
          placeholder="Digite seu E-mail..."
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <Input
          id="password"
          type="password"
          label="Senha"
          placeholder="Digite sua senha..."
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <SubmitButton type="submit" size="lg">
          Entrar
        </SubmitButton>
        <CreateAccountLink to="/cadastro">Criar uma conta</CreateAccountLink>
      </Form>
    </AuthLayout>
  );
}

import { useState, type FormEvent, type ReactElement } from 'react';
import { useNavigate } from 'react-router';
import { authUser, createURL } from '../../api/api_functions';
import {
  BASE_URL,
  PATH_ADMIN,
  PATH_AUTH,
  PATH_DISPATCHER,
  PATH_OPERATOR,
} from '../../api/urls';
import { AuthLayout } from '../../components/AuthLayout/AuthLayout';
import { Input } from '../../components/Input/Input';
import { Select } from '../../components/Select/Select';
import type {
  AuthProfile,
  AuthProfileOption,
  LoginCredentials,
} from '../../types/models';
import {
  CreateAccountLink,
  ErrorMessage,
  Form,
  SubmitButton,
} from './Login.styles';

const AUTH_PROFILES: readonly AuthProfileOption[] = [
  { value: 'operador', label: 'Operador Portuário', path: PATH_OPERATOR },
  { value: 'despachante', label: 'Despachante', path: PATH_DISPATCHER },
  { value: 'administrador', label: 'Administrador', path: PATH_ADMIN },
];

// Página de login que autentica o usuário na API conforme o perfil selecionado e redireciona para a lista de cargas.
export function Login(): ReactElement {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<AuthProfile>('operador');
  const [login, setLogin] = useState<string>('');
  const [senha, setSenha] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Valida os campos preenchidos, autentica via API e armazena token/usuário na sessão.
  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setErrorMessage('');

    const trimmedLogin = login.trim();
    const trimmedSenha = senha.trim();

    if (!trimmedLogin || !trimmedSenha) {
      setErrorMessage('Informe o login e a senha.');
      return;
    }

    const selectedProfile = AUTH_PROFILES.find(
      (option) => option.value === profile
    );
    if (!selectedProfile) {
      setErrorMessage('Selecione um perfil válido.');
      return;
    }

    const credentials: LoginCredentials = {
      login: trimmedLogin,
      senha: trimmedSenha,
    };

    try {
      setIsSubmitting(true);
      const authUrl = await createURL(
        BASE_URL,
        `${selectedProfile.path}${PATH_AUTH}`
      );
      const authData = await authUser(authUrl, credentials);

      localStorage.setItem('authToken', authData.token);
      localStorage.setItem('authUser', JSON.stringify(authData.usuario));

      navigate('/cargas', { state: authData });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Erro ao realizar login.';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout title="Login">
      <Form onSubmit={handleSubmit}>
        <Select
          id="profile"
          label="Perfil:"
          value={profile}
          onChange={(event) => setProfile(event.target.value as AuthProfile)}
          disabled={isSubmitting}
        >
          {AUTH_PROFILES.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>

        <Input
          id="login"
          type="text"
          label="Login:"
          placeholder="Digite seu login..."
          value={login}
          onChange={(event) => setLogin(event.target.value)}
          disabled={isSubmitting}
          required
        />

        <Input
          id="password"
          type="password"
          label="Senha:"
          placeholder="Digite sua senha..."
          value={senha}
          onChange={(event) => setSenha(event.target.value)}
          disabled={isSubmitting}
          required
        />

        {errorMessage && <ErrorMessage role="alert">{errorMessage}</ErrorMessage>}

        <SubmitButton type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? 'Entrando...' : 'Entrar'}
        </SubmitButton>
        <CreateAccountLink to="/cadastro">Criar uma conta</CreateAccountLink>
      </Form>
    </AuthLayout>
  );
}

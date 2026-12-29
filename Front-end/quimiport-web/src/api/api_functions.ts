import axios from 'axios';
import type {
  AuthResponse,
  CargoApiItem,
  CargoDocument,
  CargoHistoryEntry,
  CargoItem,
  CargoListApiResponse,
  CargoStatus,
  LoginCredentials,
  ProductApiItem,
  ProductItem,
} from '../types/models';
import { BASE_URL, PATH_CARGO } from './urls';

// Monta o cabeçalho Authorization com o token salvo na sessão, quando disponível.
function getAuthHeaders(): Record<string, string> {
  const token = localStorage.getItem('authToken');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// Converte um produto vindo da API para o modelo utilizado no Front-End.
function mapApiProductToProductItem(product: ProductApiItem): ProductItem {
  return {
    id: product.id,
    code: product.codigoONU,
    name: product.nome,
    riskClass: product.classeRisco,
    status: product.statusAtivo ? 'Ativo' : 'Desativado',
    compatibility: product.grupoCompatibilidade,
    description: product.descricao,
  };
}

// Converte uma carga vinda da API para o modelo utilizado no Front-End.
function mapApiCargoToCargoItem(cargo: CargoApiItem): CargoItem {
  const products: ProductItem[] = (cargo.produto ?? []).map(
    mapApiProductToProductItem
  );
  const documents: CargoDocument[] = (cargo.documentos ?? []).map((doc) => ({
    id: doc.id,
    name: doc.nome,
    description: doc.descricao,
    validated: doc.validado,
    fileUrl: doc.arquivo,
  }));
  const history: CargoHistoryEntry[] = (cargo.historico ?? []).map(
    (entry, index) => ({
      id: index + 1,
      date: entry.data,
      description: entry.motivo,
      previousStatus: entry.statusAnterior as CargoStatus | undefined,
      newStatus: entry.statusNovo as CargoStatus | undefined,
    })
  );

  const productSummary =
    products.map((item) => item.name).join(', ') || 'Sem produto';

  return {
    id: cargo.id,
    code: cargo.codigoCarga,
    product: productSummary,
    status: cargo.status,
    quantity: cargo.quantidade,
    unit: cargo.unidadeMedida,
    origin: cargo.origem,
    destination: cargo.destino,
    entryDate: cargo.dataEntrada,
    createdAt: cargo.dataCriacao,
    updatedAt: cargo.dataAtualizacao,
    products,
    documents,
    history,
    responsibleUser: cargo.responsavelTecnico,
  };
}

// Função para criar uma URL completa a partir de uma base, um caminho e um ID opcional.
// Recebe: Uma URL base, um caminho e um ID opcional.
// Retorna: Uma URL completa (string).
export async function createURL(
  base: string,
  path: string,
  id?: string
): Promise<string> {
  if (id) {
    return new URL(`${path}/${id}`, base).toString();
  }
  return new URL(path, base).toString();
}

// Função para executar um GET request autenticado para a URL fornecida e retornar os dados da resposta.
// Recebe: Uma URL completa.
// Retorna: Os dados da resposta da API.
export async function getData<T>(url: string): Promise<T> {
  try {
    const response = await axios.get<T>(url, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError<{ erro?: string }>(error)) {
      const message =
        error.response?.data?.erro ||
        'Não foi possível conectar ao servidor.';
      throw new Error(message);
    }
    throw new Error('Erro inesperado ao buscar dados.');
  }
}

// Função para listar todas as cargas químicas cadastradas na API.
// Retorna: Lista de cargas no formato CargoItem[].
export async function getCargos(): Promise<CargoItem[]> {
  const url = await createURL(BASE_URL, PATH_CARGO);
  const response = await getData<CargoListApiResponse | CargoApiItem[]>(url);
  const rawList = Array.isArray(response)
    ? response
    : (response.listaCargas ?? []);

  return rawList.map(mapApiCargoToCargoItem);
}

// Função para autenticar um usuário na API.
// Recebe: Uma URL completa e um objeto com as credenciais de login (login e senha).
// Retorna: Um token JWT e o objeto do usuário autenticado.
export async function authUser(
  url: string,
  data: LoginCredentials
): Promise<AuthResponse> {
  try {
    const response = await axios.post<AuthResponse>(url, data);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError<{ erro?: string }>(error)) {
      const message =
        error.response?.data?.erro ||
        'Não foi possível conectar ao servidor de autenticação.';
      throw new Error(message);
    }
    throw new Error('Erro inesperado ao autenticar usuário.');
  }
}

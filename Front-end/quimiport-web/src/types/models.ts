// Níveis de acesso disponíveis para os usuários do sistema.
export type AccessLevel = 0 | 1 | 2 | 3 | 4 | 5;

// Opção de cargo/perfil exibida no formulário de cadastro.
export interface UserRoleOption {
  value: AccessLevel;
  label: string;
}

// Modelo de dados de um usuário (responsável técnico / operador / despachante).
export interface User {
  id: string;
  nome: string;
  email: string;
  nivelAcesso: AccessLevel;
}

// Credenciais utilizadas na autenticação do usuário.
export interface LoginCredentials {
  login: string;
  senha: string;
}

// Perfis disponíveis nas rotas de autenticação.
export type AuthProfile = 'operador' | 'despachante' | 'administrador';

// Opção de perfil exibida no seletor da tela de login.
export interface AuthProfileOption {
  value: AuthProfile;
  label: string;
  path: string;
}

// Perfil do usuário retornado pela API de autenticação.
export interface UserProfile {
  nomePerfil: string;
  descricaoPerfil: string;
  nivelAcesso: AccessLevel;
}

// Usuário autenticado retornado pela API.
export interface AuthenticatedUser {
  id: string;
  nome: string;
  email: string;
  login: string;
  perfilUsuario: UserProfile;
}

// Resposta retornada pelas rotas de autenticação.
export interface AuthResponse {
  token: string;
  usuario: AuthenticatedUser;
}

// Dados do formulário de cadastro de usuário.
export interface UserRegistration {
  email: string;
  nome: string;
  nivelAcesso: AccessLevel;
  password: string;
  confirmPassword: string;
}

// Status possíveis de uma carga química.
export type CargoStatus =
  | 'REGISTRADA'
  | 'EM_ANALISE'
  | 'LIBERADA'
  | 'EM_MOVIMENTO'
  | 'EM_INSPECAO'
  | 'BLOQUEADA'
  | 'CANCELADA'
  | 'FINALIZADA';

// Classes de risco ONU suportadas para produtos químicos.
export type RiskClass =
  | 'NENHUM'
  | 'CLASSE_1 - Explosivos'
  | 'CLASSE_2 - Gases'
  | 'CLASSE_3 - Liquidos Corrosivos'
  | 'CLASSE_4 - Solidos Corrosivos'
  | 'CLASSE_5 - Oxidantes'
  | 'CLASSE_6 - Toxicos/Infectantes'
  | 'CLASSE_7 - Radioativos'
  | 'CLASSE_8 - Corrossivos'
  | 'CLASSE_9 - Outros';

// Status de ativação de um produto químico.
export type ProductStatus = 'Ativo' | 'Desativado';

// Modelo de dados de um produto químico.
export interface ProductItem {
  id: string | number;
  code: string;
  name: string;
  riskClass: RiskClass;
  status: ProductStatus;
  compatibility?: string;
  description?: string;
  updateDescription?: string;
}

// Documento associado a uma carga química.
export interface CargoDocument {
  id: string | number;
  name: string;
  description?: string;
  validated?: boolean;
  fileUrl?: string;
}

// Registro de alteração no histórico de uma carga.
export interface CargoHistoryEntry {
  id: string | number;
  date: string;
  description: string;
  previousStatus?: CargoStatus;
  newStatus?: CargoStatus;
}

// Abas disponíveis no modal de detalhes da carga.
export type CargoDetailsTab = 'produtos' | 'documentos' | 'historico';

// Responsável técnico associado a uma carga química.
export interface CargoResponsible {
  id: string;
  nome: string;
  email: string;
  nivelAcesso?: AccessLevel;
}

// Modelo de dados de uma carga química.
export interface CargoItem {
  id: string | number;
  code?: string;
  product?: string;
  status: CargoStatus;
  quantity?: number;
  unit?: string;
  origin?: string;
  destination?: string;
  entryDate?: string;
  createdAt?: string;
  updatedAt?: string;
  products?: ProductItem[];
  documents?: CargoDocument[];
  history?: CargoHistoryEntry[];
  responsibleUser?: CargoResponsible;
}

// Estrutura de produto retornada pela API.
export interface ProductApiItem {
  id: string;
  nome: string;
  descricao: string;
  codigoONU: string;
  classeRisco: RiskClass;
  grupoCompatibilidade: string;
  statusAtivo: boolean;
}

// Estrutura de documento de carga retornada pela API.
export interface CargoDocumentApiItem {
  id: string;
  nome: string;
  descricao: string;
  validado: boolean;
  arquivo?: string;
}

// Estrutura de histórico de atualização retornada pela API.
export interface CargoHistoryApiItem {
  data: string;
  motivo: string;
  statusAnterior: string;
  statusNovo: string;
}

// Estrutura de carga química retornada pela API.
export interface CargoApiItem {
  id: string;
  codigoCarga: string;
  quantidade: number;
  unidadeMedida: string;
  origem: string;
  destino: string;
  status: CargoStatus;
  responsavelTecnico?: CargoResponsible;
  produto?: ProductApiItem[];
  documentos?: CargoDocumentApiItem[];
  historico?: CargoHistoryApiItem[];
  dataEntrada?: string;
  dataCriacao?: string;
  dataAtualizacao?: string;
}

// Resposta da listagem de cargas retornada pela API.
export interface CargoListApiResponse {
  listaCargas: CargoApiItem[];
}

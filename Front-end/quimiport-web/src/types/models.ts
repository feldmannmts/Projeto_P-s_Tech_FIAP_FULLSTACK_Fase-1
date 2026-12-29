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
  email: string;
  password: string;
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
  id: number;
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

// Modelo de dados de uma carga química.
export interface CargoItem {
  id: number;
  code?: string;
  product?: string;
  status: CargoStatus;
  quantity?: number;
  unit?: string;
  origin?: string;
  destination?: string;
  products?: ProductItem[];
  documents?: CargoDocument[];
  history?: CargoHistoryEntry[];
  responsibleUser?: User;
}

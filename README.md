# QuimiPort — Documento de Design de Software (Fase 3)

> **Tech Challenge — Pós Tech FIAP | Full Stack Development | Fase 3**
>
> Evolução técnica e arquitetural do sistema de gestão de cargas químicas portuárias: incorporando gestão completa de usuários (**Administradores, Operadores e Despachantes**), **Autenticação via JWT**, **Autorização baseada em Perfis e Níveis de Acesso (RBAC)**, proteção contra exposição de senhas (`bcryptjs` + `UsuarioOutputDTO`), **CORS**, **Seed do primeiro Administrador**, **Swagger UI com Bearer Auth**, **18 Testes Automatizados (Jest)** e preparação para integração com o **Front-end React**.

---

## 1. Objetivo e Escopo da Fase 3

O **QuimiPort** é uma plataforma para controle operacional, segurança e rastreabilidade de produtos e cargas químicas em ambiente portuário (inspirado nas operações do Porto de Santos).

Enquanto a **Fase 1** (`docs/Fase1/DesignDocument.md`) estabeleceu a modelagem de domínio (DDD) e a **Fase 2** (`docs/Fase2/DesignDocument_Fase2.md`) entregou a primeira versão da API REST com PostgreSQL, Testes, Swagger, Docker e CI/CD (ainda sem autenticação), a **Fase 3** evolui a solução em duas frentes:

1. **Evolução do Back-end (Concluída):**
   - Remoção do usuário mockado no Express (`app.ts`) e adoção de **Autenticação Real com JWT (`jsonwebtoken`)**;
   - Armazenamento seguro de senhas com hash irreversível via **`bcryptjs`** e sanitização estrita via **`UsuarioOutputDTO`** (senhas nunca aparecem nas respostas JSON);
   - **Controle de Acesso Baseado em Perfis (RBAC)** reaproveitando a arquitetura de domínio existente (`enumNivelAcesso`, `IPerfilUsuario` e `ValidarNivelAcesso`);
   - Implementação das **14 novas rotas REST** de gestão e autenticação para **Administradores**, **Operadores** e **Despachantes** (com paginação e filtro por `login`);
   - Persistência em nova tabela relacional **`usuarios`** no PostgreSQL + script idempotente de **Seed do primeiro Administrador** (`npm run seed`);
   - Habilitação de **CORS** (`cors`) e completude dos campos de `CargaQuimica` (`quantidade`, `unidadeMedida`, `origemCarga`, `destinoCarga`, `documentacaoObrigatoria`, datas e histórico de transições) para consumo pelo Front-end React;
   - Atualização do **Swagger UI (OpenAPI 3.0)** com esquema **`bearerAuth`** (botão *Authorize*) e documentação dos códigos HTTP `401` e `403`;
   - Expansão da suíte de testes automatizados **Jest** para **18 cenários** (`tests/quimiport.spec.ts` + `tests/usuarios.spec.ts`).
2. **Interface Web em React (Próxima Etapa da Fase 3):**
   - Desenvolvimento da aplicação responsiva em React integrada aos endpoints REST autenticados (Login, Lista de Cargas com busca/filtro, Detalhes da Carga, Registro de Carga, Atualização de Status, Produtos Químicos e Página Administrativa).

---

## 2. Entendimento do Domínio e Perfis de Acesso (Fase 3)

### 2.1 Evolução do Controle de Permissões (`enumNivelAcesso`)

Na Fase 3, o sistema passou a proteger **todas as rotas** (exceto as rotas de autenticação e `/api-docs`) usando a hierarquia numérica de `src/domain/enums/enumNivelAcesso.ts`, validada pelo caso de uso central `ValidarNivelAcesso` (`_usuario.nivelAcesso >= nivelAcesso`):

| Nível (`enumNivelAcesso`) | Valor Numérico | Perfil na Fase 3 | Permissões no Sistema |
|---|---|---|---|
| `DESPACHANTE` | `0` | **Despachante** | Apenas consultas (`GET`) em Produtos Químicos e Cargas Químicas. Recebe `403 Forbidden` em qualquer `POST`, `PUT`, `PATCH` ou `DELETE`. |
| `OPERADOR_PORTUARIO` | `1` | **Operador** | Mantém Produtos Químicos (`POST`, `PUT`, `PATCH /inativar`), registra e altera status de Cargas Químicas (`POST`, `PATCH /status`, `/bloquear`, `/liberar`, `/cancelar`, `/validar`) e gerencia Despachantes (`/despachantes`). |
| `INSPETOR_QUALIDADE` | `2` | *(Preservado do Domínio)* | Mantido na hierarquia para compatibilidade com a modelagem DDD da Fase 1/2. |
| `RESPONSAVEL_TECNICO` | `3` | *(Preservado do Domínio)* | Mantido na hierarquia para compatibilidade com a modelagem DDD da Fase 1/2. |
| `GESTOR_OPERACIONAL` | `4` | *(Preservado do Domínio)* | Mantido na hierarquia para compatibilidade com a modelagem DDD da Fase 1/2. |
| `ADMINISTRADOR` | `5` | **Administrador** | Acesso irrestrito a todas as operações: gerencia Administradores (`/administradores`), Operadores (`/operadores`), Despachantes (`/despachantes`), Produtos e Cargas. |

---

## 3. Segurança, Autenticação (JWT) e Autorização (RBAC)

### 3.1 Fluxo de Requisição Autenticada

```mermaid
sequenceDiagram
    participant Client as Cliente (React / Swagger)
    participant AuthRoute as POST /*/autenticacao
    participant AuthUC as AutenticarUsuario
    participant AuthMW as autenticarMiddleware
    participant RoleMW as autorizarPerfisMiddleware
    participant ValidarUC as ValidarNivelAcesso
    participant Ctrl as Controller / UseCase

    Client->>AuthRoute: { login, senha }
    AuthRoute->>AuthUC: Busca usuário + bcrypt.compare()
    AuthUC-->>Client: 200 OK { token (JWT), usuario (sem senha) }

    Client->>AuthMW: Request + Header "Authorization: Bearer <token>"
    alt Token ausente, inválido ou expirado
        AuthMW-->>Client: 401 Unauthorized
    else Token válido
        AuthMW->>RoleMW: Anexa req.usuario (UsuarioOutputDTO) e chama next()
        RoleMW->>ValidarUC: executar(req.usuario.perfilUsuario, nivelMinimo)
        alt Nível insuficiente
            RoleMW-->>Client: 403 Forbidden
        else Autorizado
            RoleMW->>Ctrl: Executa regra de negócio e retorna resposta
            Ctrl-->>Client: 200 / 201 OK
        end
    end
```

### 3.2 Componentes de Segurança Implementados
- **Hash de Senha (`bcryptjs`):** Toda senha cadastrada ou atualizada passa por `bcrypt.hash(senha, 10)` antes de ser persistida na coluna `senha_hash`. Na autenticação, a comparação é feita com `bcrypt.compare(senhaDigitada, usuario.senha)`.
- **Proteção contra Vazamento de Senha (`src/application/DTO/usuarioDTO.ts`):**
  - A classe `UsuarioOutputDTO` copia explicitamente apenas `id`, `nome`, `email`, `login` e os metadados de `perfilUsuario` (`nomePerfil`, `descricaoPerfil`, `nivelAcesso`), omitindo `senha` e evitando referências circulares.
  - Nas listagens SQL (`UsuarioRepositoryPostgres.listarPorNivel`), a coluna `senha_hash` sequer é selecionada no `SELECT`.
- **Middleware de Autenticação (`src/infrastructure/integrations/autenticarMiddleware.ts`):**
  - Lê `Authorization: Bearer <token>`, valida assinatura e expiração via `jwt.verify(token, process.env.JWT_SECRET)`;
  - Estende a tipagem `Express.Request` para expor `req.usuario?: UsuarioOutputDTO`, eliminando o antigo `req.body.usuario` (que era inseguro e incompatível com `GET`/`DELETE`);
  - Retorna **`401 Unauthorized`** em caso de ausência ou invalidez do token.
- **Middleware de Autorização (`src/infrastructure/integrations/autorizarPerfisMiddleware.ts`):**
  - Factory `autorizarPerfisMiddleware(nivelMinimo: enumNivelAcesso)` que delega a decisão ao caso de uso `ValidarNivelAcesso`;
  - Retorna **`403 Forbidden`** quando o perfil autenticado não atinge o nível mínimo exigido pela rota.
- **CORS (`cors`):** Habilitado globalmente em `src/infrastructure/http/app/app.ts` para permitir requisições cross-origin do Front-end React.

---

## 4. Modelagem de Domínio Atualizada (DDD)

### 4.1 Entidades de Usuário e Perfil (`src/domain/Entities/Usuarios_E_Perfis.ts` & `IUsuario.ts`)

```text
IUsuario / UsuarioData:
  id: string (UUID gerado via crypto.randomUUID())
  nome: string
  email: string (único)
  login: string (único, usado na autenticação)
  senha: string (sempre hash bcrypt na persistência; nunca retornado em DTOs)
  perfilUsuario: IPerfilUsuario

IPerfilUsuario / PerfilUsuario:
  nomePerfil: string ("ADMINISTRADOR" | "OPERADOR" | "DESPACHANTE")
  descricaoPerfil: string
  nivelAcesso: enumNivelAcesso
  usuario?: IUsuario (opcional para evitar referência circular em JSON/JWT)
```

### 4.2 Evolução da `CargaQuimica` (`src/domain/Entities/CargaQuimica.ts` & `ICargaQuimica.ts`)

Para atender aos formulários de registro e telas de detalhes do Front-end React (Fase 3), `CargaQuimica` foi expandida com:
- `quantidade: number` (persistido na coluna `quantidade` do PostgreSQL);
- `unidadeMedida`, `origemCarga`, `destinoCarga` (atribuídos diretamente no construtor);
- `dataEntrada`, `dataCriacao`, `dataAtualizacao` (retornados nas consultas do PostgreSQL);
- Suporte a `documentacaoObrigatoria` no `RegistrarCargaDTO`, instanciando automaticamente um `DocumentoCarga` (`id: "doc-1"`, `validado: false`) quando informado no registro;
- Registro automático de histórico (`AtualizacaoHistorico`) em toda transição executada por `AtualizarStatusCarga`, `BloquearCarga`, `LiberarCarga` e `CancelarCarga`.

---

## 5. Modelagem de Dados e Persistência (PostgreSQL)

Na Fase 3, o schema em `src/infrastructure/database/connection.ts` passou a contar com **3 tabelas relacionais**: `usuarios`, `produtos_quimicos` e `cargas_quimicas`, além do script de seed `src/infrastructure/database/seedAdmin.ts` (`npm run seed`) responsável por criar o primeiro Administrador de forma idempotente.

### 5.1 Diagrama UML de Classes/Tabelas do Banco de Dados (Modelo Físico + JSONB)

```mermaid
classDiagram
    direction LR

    class usuarios {
        <<Table>>
        +VARCHAR(100) id [PK]
        +VARCHAR(255) nome [NOT NULL]
        +VARCHAR(255) email [UNIQUE, NOT NULL]
        +VARCHAR(100) login [UNIQUE, NOT NULL]
        +VARCHAR(255) senha_hash [NOT NULL]
        +VARCHAR(50) nome_perfil [NOT NULL]
        +VARCHAR(255) descricao_perfil
        +INTEGER nivel_acesso [NOT NULL]
        +TIMESTAMP data_criacao
        +TIMESTAMP data_atualizacao
    }

    class produtos_quimicos {
        <<Table>>
        +VARCHAR(100) id [PK]
        +VARCHAR(255) nome [NOT NULL]
        +TEXT descricao
        +VARCHAR(100) codigo_onu [NOT NULL]
        +VARCHAR(100) classe_risco [NOT NULL]
        +VARCHAR(100) grupo_compatibilidade
        +BOOLEAN status_ativo [DEFAULT TRUE]
        +JSONB historico
        +TIMESTAMP data_criacao
        +TIMESTAMP data_atualizacao
    }

    class cargas_quimicas {
        <<Table>>
        +VARCHAR(100) id [PK]
        +VARCHAR(100) codigo_carga [NOT NULL]
        +VARCHAR(50) status [NOT NULL]
        +VARCHAR(100) produto_id [FK -> produtos_quimicos.id]
        +NUMERIC quantidade [NOT NULL, DEFAULT 1]
        +VARCHAR(50) unidade_medida
        +VARCHAR(255) origem_carga
        +VARCHAR(255) destino_carga
        +JSONB responsavel_tecnico [NOT NULL]
        +JSONB documentos [DEFAULT '[]']
        +JSONB historico
        +TIMESTAMP data_entrada
        +TIMESTAMP data_criacao
        +TIMESTAMP data_atualizacao
    }

    class DocumentoCarga_JSONB {
        <<JSONB Array Element>>
        +String id
        +String nome
        +String descricao
        +Boolean validado
        +String arquivo
    }

    class Historico_JSONB {
        <<JSONB Object>>
        +AtualizacaoHistorico[] listaAtualizacoes
        +Date dataAtualizacao
        +String descricao
        +String statusAnterior
        +String statusNovo
    }

    class ResponsavelTecnico_JSONB {
        <<JSONB Object>>
        +String id
        +String nome
        +String email
        +String login
        +IPerfilUsuario perfilUsuario
    }

    produtos_quimicos "1" --> "0..*" cargas_quimicas : "produto_id (FK)"
    usuarios "1" ..> "0..*" cargas_quimicas : "registra / opera (snapshot JSONB)"
    cargas_quimicas "1" *-- "0..*" DocumentoCarga_JSONB : "documentos (JSONB)"
    cargas_quimicas "1" *-- "1" Historico_JSONB : "historico (JSONB)"
    produtos_quimicos "1" *-- "1" Historico_JSONB : "historico (JSONB)"
    cargas_quimicas "1" *-- "1" ResponsavelTecnico_JSONB : "responsavel_tecnico (JSONB)"
```

### 5.2 Diagrama Entidade-Relacionamento (DER)

```mermaid
erDiagram
    USUARIOS ||--o{ CARGAS_QUIMICAS : "opera / registra"
    PRODUTOS_QUIMICOS ||--o{ CARGAS_QUIMICAS : "possui (produto_id FK)"
    CARGAS_QUIMICAS ||--o{ DOCUMENTO_CARGA_JSONB : "agrega (documentos)"
    CARGAS_QUIMICAS ||--|{ HISTORICO_JSONB : "registra (historico)"
    PRODUTOS_QUIMICOS ||--|{ HISTORICO_JSONB : "registra (historico)"

    USUARIOS {
        varchar id PK
        varchar nome
        varchar email UK
        varchar login UK
        varchar senha_hash
        varchar nome_perfil
        varchar descricao_perfil
        integer nivel_acesso
        timestamp data_criacao
        timestamp data_atualizacao
    }

    PRODUTOS_QUIMICOS {
        varchar id PK
        varchar nome
        text descricao
        varchar codigo_onu
        varchar classe_risco
        varchar grupo_compatibilidade
        boolean status_ativo
        jsonb historico
        timestamp data_criacao
        timestamp data_atualizacao
    }

    CARGAS_QUIMICAS {
        varchar id PK
        varchar codigo_carga
        varchar status
        varchar produto_id FK
        numeric quantidade
        varchar unidade_medida
        varchar origem_carga
        varchar destino_carga
        jsonb responsavel_tecnico
        jsonb documentos
        jsonb historico
        timestamp data_entrada
        timestamp data_criacao
        timestamp data_atualizacao
    }

    DOCUMENTO_CARGA_JSONB {
        string id
        string nome
        string descricao
        boolean validado
        string arquivo
    }

    HISTORICO_JSONB {
        datetime dataAtualizacao
        string descricao
        string statusAnterior
        string statusNovo
    }
```

### 5.3 Repositórios (Portas e Adaptadores)

| Porta (Interface) | Implementação PostgreSQL (Produção) | Implementação Memória (Testes Jest) |
|---|---|---|
| `IProdutoRepository` | `ProdutoRepositoryPostgres` (`RepositoriePostgres.ts`) | `ProdutoRepositoryMemoria` (`RepositorieMemoria.ts`) |
| `ICargaRepository` | `CargaQuimicaRepositoryPostgres` (`RepositoriePostgres.ts`) | `CargaQuimicaRepositoryMemoria` (`RepositorieMemoria.ts`) |
| `IUsuarioRepository` (`RepositorieUsuarios.ts`) | `UsuarioRepositoryPostgres` (`RepositorieUsuarioPostgres.ts`) | `UsuarioRepositoryMemoria` (`RepositorieMemoria.ts`) |

---

## 6. Mapeamento Completo de Endpoints REST (Fase 2 + Fase 3)

### 6.1 Novos Endpoints de Usuários e Autenticação (Fase 3)

| Recurso | Método | Rota | Autenticação | Permissão Mínima | Query / Body / Observações |
|---|---|---|---|---|---|
| **Auth Admin** | `POST` | `/administradores/autenticacao` | Pública | — | Body: `{ login, senha }` → Retorna `{ token, usuario }` |
| **Auth Operador** | `POST` | `/operadores/autenticacao` | Pública | — | Body: `{ login, senha }` → Retorna `{ token, usuario }` |
| **Auth Despachante** | `POST` | `/despachantes/autenticacao` | Pública | — | Body: `{ login, senha }` → Retorna `{ token, usuario }` |
| **Administradores** | `GET` | `/administradores` | JWT (`401`) | `ADMINISTRADOR` (`403`) | Query: `?pagina=1&limite=10` |
| **Administradores** | `PUT` | `/administradores/:id` | JWT (`401`) | `ADMINISTRADOR` (`403`) | Body: `{ nome, email }` |
| **Administradores** | `DELETE` | `/administradores/:id` | JWT (`401`) | `ADMINISTRADOR` (`403`) | Exclui administrador pelo ID |
| **Operadores** | `POST` | `/operadores` | JWT (`401`) | `ADMINISTRADOR` (`403`) | Body: `{ nome, email, login, senha }` |
| **Operadores** | `GET` | `/operadores` | JWT (`401`) | `ADMINISTRADOR` (`403`) | Query: `?pagina=1&limite=10&login=...` |
| **Operadores** | `PUT` | `/operadores/:id` | JWT (`401`) | `ADMINISTRADOR` (`403`) | Body: `{ nome, email, senha? }` |
| **Operadores** | `DELETE` | `/operadores/:id` | JWT (`401`) | `ADMINISTRADOR` (`403`) | Exclui operador pelo ID |
| **Despachantes** | `POST` | `/despachantes` | JWT (`401`) | `OPERADOR_PORTUARIO` (`403`) | Body: `{ nome, email, login, senha }` (Operador ou Admin) |
| **Despachantes** | `GET` | `/despachantes` | JWT (`401`) | `OPERADOR_PORTUARIO` (`403`) | Query: `?pagina=1&limite=10&login=...` |
| **Despachantes** | `PUT` | `/despachantes/:id` | JWT (`401`) | `OPERADOR_PORTUARIO` (`403`) | Body: `{ nome, email, senha? }` |
| **Despachantes** | `DELETE` | `/despachantes/:id` | JWT (`401`) | `OPERADOR_PORTUARIO` (`403`) | Exclui despachante pelo ID |

### 6.2 Endpoints de Produtos e Cargas Protegidos na Fase 3

| Método | Rota | Autenticação | Permissão Mínima | Perfis Autorizados |
|---|---|---|---|---|
| `GET` | `/produtos-quimicos` | JWT (`401`) | `DESPACHANTE` | Despachante, Operador, Admin |
| `GET` | `/produtos-quimicos/:id` | JWT (`401`) | `DESPACHANTE` | Despachante, Operador, Admin |
| `POST` | `/produtos-quimicos` | JWT (`401`) | `OPERADOR_PORTUARIO` (`403`) | Operador, Admin |
| `PUT` | `/produtos-quimicos/:id` | JWT (`401`) | `OPERADOR_PORTUARIO` (`403`) | Operador, Admin |
| `PATCH` | `/produtos-quimicos/:id/inativar` | JWT (`401`) | `OPERADOR_PORTUARIO` (`403`) | Operador, Admin |
| `GET` | `/cargas-quimicas` | JWT (`401`) | `DESPACHANTE` | Despachante, Operador, Admin |
| `GET` | `/cargas-quimicas/:id` | JWT (`401`) | `DESPACHANTE` | Despachante, Operador, Admin |
| `POST` | `/cargas-quimicas` | JWT (`401`) | `OPERADOR_PORTUARIO` (`403`) | Operador, Admin |
| `PATCH` | `/cargas-quimicas/:id/status` | JWT (`401`) | `OPERADOR_PORTUARIO` (`403`) | Operador, Admin |
| `PATCH` | `/cargas-quimicas/:id/bloquear` | JWT (`401`) | `OPERADOR_PORTUARIO` (`403`) | Operador, Admin |
| `PATCH` | `/cargas-quimicas/:id/liberar` | JWT (`401`) | `OPERADOR_PORTUARIO` (`403`) | Operador, Admin |
| `PATCH` | `/cargas-quimicas/:id/cancelar` | JWT (`401`) | `OPERADOR_PORTUARIO` (`403`) | Operador, Admin |
| `PATCH` | `/cargas-quimicas/:idCarga/documentos/:idDocumento/validar` | JWT (`401`) | `OPERADOR_PORTUARIO` (`403`) | Operador, Admin |

---

## 7. Máquina de Estados e Regras de Negócio Mantidas

Todas as regras da Fase 2 permanecem válidas e protegidas exclusivamente no back-end (o front-end React apenas antecipa validações de UX, sem substituir as validações da API):

```mermaid
stateDiagram-v2
    [*] --> REGISTRADA : POST /cargas-quimicas

    REGISTRADA --> EM_ANALISE : PATCH /status (EM_ANALISE)
    REGISTRADA --> CANCELADA : PATCH /cancelar (com motivo)

    EM_ANALISE --> EM_INSPECAO : PATCH /status (EM_INSPECAO)
    EM_ANALISE --> CANCELADA : PATCH /cancelar (com motivo)

    EM_INSPECAO --> LIBERADA : PATCH /liberar (Doc validado + Produto ativo)
    EM_INSPECAO --> BLOQUEADA : PATCH /bloquear (com motivo)
    EM_INSPECAO --> CANCELADA : PATCH /cancelar (com motivo)

    BLOQUEADA --> CANCELADA : PATCH /cancelar (com motivo)

    LIBERADA --> EM_MOVIMENTO : PATCH /status (EM_MOVIMENTO)
    LIBERADA --> CANCELADA : PATCH /cancelar (com motivo)

    EM_MOVIMENTO --> FINALIZADA : PATCH /status (FINALIZADA)

    FINALIZADA --> [*] : Estado Terminal
    CANCELADA --> [*] : Estado Terminal
```

---

## 8. Arquitetura Completa (Clean Architecture — Fase 3)

```mermaid
flowchart LR
    Client["Cliente (React / Swagger UI)"] --> CORS["Express + CORS (app.ts)"]
    CORS --> AuthMW["autenticarMiddleware (JWT / 401)"]
    AuthMW --> RoleMW["autorizarPerfisMiddleware (RBAC / 403)"]
    RoleMW --> Routes["Routes (Usuario / Produto / Carga)"]
    Routes --> Controllers["Controllers (Usuario / Produto / Carga)"]
    Controllers --> UseCases["Application Use Cases & DTOs"]
    UseCases --> Domain["Domain Entities & Enums"]
    UseCases --> Ports["Repository Interfaces"]
    Ports -. "Produção" .- Postgres["PostgreSQL (usuarios, produtos_quimicos, cargas_quimicas)"]
    Ports -. "Testes" .- Mem["RepositorieMemoria"]
```

O `src/Composition/container.ts` atua como o **Composition Root**, instanciando `produtoRepository`, `cargaRepository` e `usuarioRepository` (PostgreSQL), injetando-os nos respectivos Casos de Uso e exportando `produtoController`, `cargaController` e `usuarioController`.

---

## 9. Qualidade e Testes Automatizados (Jest — 18 Cenários)

O projeto conta agora com **2 suítes de testes automatizados** executadas por `npm test` (e no pipeline CI do GitHub Actions):

### 9.1 `tests/quimiport.spec.ts` (12 Cenários de Produtos e Cargas — Fase 2)
1. Cadastro de produto químico válido (`statusAtivo = true`).
2. Bloqueio de cadastro de produto sem nome.
3. Bloqueio de cadastro de produto sem classe de risco.
4. Registro de carga química válida com status inicial `REGISTRADA`.
5. Bloqueio de registro de carga com produto químico inativo.
6. Bloqueio de registro de carga com quantidade `<= 0`.
7. Bloqueio de liberação de carga sem documentação obrigatória validada.
8. Atualização de status da carga (`REGISTRADA -> EM_ANALISE -> EM_INSPECAO`).
9. Validação de transições permitidas (incluindo validação de documento e liberação).
10. Bloqueio de transições proibidas (`REGISTRADA -> FINALIZADA`, etc.).
11. Cancelamento de carga com motivo e bloqueio de alterações posteriores em estado terminal.
12. Bloqueio de tentativa de movimentar carga `BLOQUEADA`.

### 9.2 `tests/usuarios.spec.ts` (6 Cenários de Usuários, JWT e RBAC — Fase 3)
13. Cadastro de operador com senha hasheada (`bcryptjs`) e verificação de ausência de `senha` no retorno (`UsuarioOutputDTO`).
14. Bloqueio de cadastro com `login` ou `email` duplicado (`CONFLITO` → `409`).
15. Listagem de despachantes com paginação (`pagina`, `limite`, `totalPaginas`) e filtro por `login`, sem expor senha.
16. Edição (incluindo troca opcional de senha) e exclusão de operador.
17. Autenticação de operador gerando JWT válido e bloqueio com senha incorreta (`NAO_AUTORIZADO` → `401`).
18. Validação direta dos middlewares: retorno `401` sem token, extração de `req.usuario` com token válido, bloqueio `403` para `DESPACHANTE` em rota de `OPERADOR_PORTUARIO` e liberação em rota de consulta.

---

## 10. Estrutura Real de Pastas do Back-end (Atualizada para Fase 3)

```text
Projeto_Pós_Tech_FIAP_FULLSTACK_Fase 1/
│
├── .github/
│   └── workflows/
│       └── ci.yml                              # Pipeline de CI/CD (GitHub Actions)
│
├── docs/
│   ├── Fase1/
│   │   └── DesignDocument.md                   # Documento de Design (Fase 1)
│   ├── Fase2/
│   │   ├── DesignDocument_Fase2.md             # Documento de Design (Fase 2)
│   │   └── POSTECH - FSDT - Tech Challenge - Fase 2.pdf
│   └── Fase3/
│       └── DesignDocument_Fase3.md             # Documento de Design atualizado (Fase 3)
│
├── src/
│   ├── domain/
│   │   ├── Entities/
│   │   │   ├── Aggregate Interfaces/           # IDocumentoCarga, IHistorico, IVeiculo
│   │   │   ├── Domain Interfaces/              # ICargaQuimica, IProdutoQuimico, IUsuario
│   │   │   ├── AreaArmazenamento.ts
│   │   │   ├── CargaQuimica.ts
│   │   │   ├── DocumentoCarga.ts
│   │   │   ├── Historico.ts
│   │   │   ├── ProdutoQuimico.ts
│   │   │   ├── Usuarios_E_Perfis.ts            # UsuarioData e PerfilUsuario
│   │   │   └── Veiculos.ts
│   │   ├── ValueObjects/
│   │   └── enums/
│   │       ├── enumClasseRisco.ts
│   │       ├── enumNivelAcesso.ts              # DESPACHANTE (0) até ADMINISTRADOR (5)
│   │       ├── enumStatusCarga.ts
│   │       └── enumTipoVeiculo.ts
│   │
│   ├── application/
│   │   ├── DTO/
│   │   │   ├── cargaDTO.ts
│   │   │   ├── produtoDTO.ts
│   │   │   └── usuarioDTO.ts                   # UsuarioOutputDTO (sem senha) + DTOs CRUD/Auth
│   │   ├── Ports/
│   │   │   └── Repositories/
│   │   │       ├── RepositorieCarga.ts
│   │   │       ├── RepositorieProduto.ts
│   │   │       ├── RepositoriePostgres.ts
│   │   │       └── RepositorieUsuarioPostgres.ts
│   │   └── Use Cases/
│   │       ├── Produto/                        # Cadastrar, Listar, BuscarPorID, Atualizar, Inativar
│   │       ├── Carga/                          # Registrar, Listar, GetID, AtualizarStatus, Bloquear, Liberar, Cancelar, ValidarDoc
│   │       ├── Usuario/                        # CadastrarUsuario, ListarUsuarios, EditarUsuario, ExcluirUsuario, AutenticarUsuario
│   │       └── ValidarNivelAcesso.ts
│   │
│   ├── adapters/
│   │   ├── controllers/
│   │   │   ├── CargaController.ts
│   │   │   ├── ProdutoController.ts
│   │   │   └── UsuarioController.ts
│   │   └── repositories/
│   │       ├── RepositorieMemoria.ts           # Produto, Carga e Usuario em Memória
│   │       └── RepositorieUsuarios.ts          # Interface IUsuarioRepository
│   │
│   ├── infrastructure/
│   │   ├── database/
│   │   │   ├── connection.ts                   # Pool PostgreSQL + criação das 3 tabelas
│   │   │   └── seedAdmin.ts                    # Seed do primeiro Administrador (npm run seed)
│   │   ├── integrations/
│   │   │   ├── autenticarMiddleware.ts         # Validação JWT (401) + req.usuario
│   │   │   └── autorizarPerfisMiddleware.ts    # RBAC com ValidarNivelAcesso (403)
│   │   └── http/
│   │       ├── app/app.ts                      # Express + CORS + Logs + todas as rotas
│   │       ├── routes/
│   │       │   ├── CargaRoutes.ts
│   │       │   ├── ProdutoRoutes.ts
│   │       │   └── UsuarioRoutes.ts            # /administradores, /operadores, /despachantes
│   │       └── swagger.ts                      # OpenAPI 3.0 com Bearer Auth (v2.0.0)
│   │
│   ├── Composition/
│   │   └── container.ts                        # Composition Root (DI)
│   │
│   └── index.ts                                # Servidor HTTP (Porta 35500)
│
├── tests/
│   ├── quimiport.spec.ts                       # 12 testes de Produtos e Cargas
│   └── usuarios.spec.ts                        # 6 testes de Usuários, JWT e RBAC
│
├── .env                                        # Variáveis DB_* + JWT_SECRET + JWT_EXPIRES_IN
├── Dockerfile
├── docker-compose.yml                          # db (PostgreSQL 16) + api (Node 22)
├── jest.config.cjs
├── package.json                                # Scripts: start, dev, seed, test
├── README.md
└── tsconfig.json
```

---

## 11. Próxima Etapa — Arquitetura Planejada para o Front-end React (Fase 3)

Com o back-end da Fase 3 estruturado e testado, a interface gráfica em **`frontend/`** (React + TypeScript + Styled Components + React Router + Axios + Context API) consumirá os endpoints acima com as seguintes 7 páginas obrigatórias:

1. **Login (`/login`):** Autenticação para Operadores e Despachantes (e suporte a Administradores), persistindo o JWT no `AuthContext` e enviando `Authorization: Bearer <token>` em todas as requisições.
2. **Lista de Cargas (`/cargas`):** Página principal com busca por código/produto e filtro por status.
3. **Detalhes da Carga (`/cargas/:id`):** Dados completos da carga, número ONU, classe de risco, datas, documentação obrigatória e histórico de mudanças de status.
4. **Registro de Carga (`/cargas/nova`):** Formulário exclusivo para Operadores/Admins listando apenas produtos ativos e validando quantidade `> 0` e responsável técnico.
5. **Atualização de Status (`/cargas/:id/status`):** Exclusivo para Operadores/Admins, exibindo apenas as transições válidas conforme a máquina de estados.
6. **Produtos Químicos (`/produtos`):** Consulta para todos os perfis; cadastro, edição e inativação exclusivos para Operadores/Admins.
7. **Página Administrativa (`/admin`):** Exclusiva para Operadores/Admins com ações rápidas de atualizar status, validar documento, bloquear, liberar e cancelar cargas, exibindo claramente os erros de regra de negócio retornados pela API.

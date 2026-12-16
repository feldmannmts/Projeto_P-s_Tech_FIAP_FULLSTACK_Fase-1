// src/infrastructure/http/swagger.ts
const respostasAuthPadrao = {
      401: {
            description: "Não autenticado — token ausente, inválido ou expirado",
            content: {
                  "application/json": {
                        example: { erro: "Token de autenticação não informado ou mal formatado." },
                  },
            },
      },
      403: {
            description: "Acesso negado — perfil sem permissão para esta operação",
            content: {
                  "application/json": {
                        example: {
                              erro: "Acesso negado: seu perfil não possui nível de acesso suficiente para esta operação.",
                        },
                  },
            },
      },
};

export const swaggerDocument = {
      openapi: "3.0.0",
      info: {
            title: "QuimiPort API — Gestão de Cargas Químicas Portuárias",
            version: "2.0.0",
            description:
                  "API REST para controle de produtos químicos, cargas portuárias e gestão/autenticação de usuários (Tech Challenge FIAP — Fase 3).",
      },
      servers: [
            {
                  url: "http://localhost:35500",
                  description: "Servidor Local / Docker",
            },
      ],
      components: {
            securitySchemes: {
                  bearerAuth: {
                        type: "http",
                        scheme: "bearer",
                        bearerFormat: "JWT",
                        description: "Cole aqui o token JWT retornado pelas rotas de autenticação.",
                  },
            },
      },
      security: [{ bearerAuth: [] }],
      paths: {
            // ==========================================
            // 1. AUTENTICAÇÃO (ROTAS PÚBLICAS)
            // ==========================================
            "/administradores/autenticacao": {
                  post: {
                        tags: ["1. Autenticação"],
                        summary: "Autenticar Administrador (gera token JWT)",
                        security: [],
                        requestBody: {
                              required: true,
                              content: {
                                    "application/json": {
                                          example: { login: "admin", senha: "admin123" },
                                    },
                              },
                        },
                        responses: {
                              200: { description: "Autenticado com sucesso (retorna token JWT e dados sem senha)" },
                              401: { description: "Login ou senha inválidos" },
                        },
                  },
            },
            "/operadores/autenticacao": {
                  post: {
                        tags: ["1. Autenticação"],
                        summary: "Autenticar Operador (gera token JWT)",
                        security: [],
                        requestBody: {
                              required: true,
                              content: {
                                    "application/json": {
                                          example: { login: "operador1", senha: "senha123" },
                                    },
                              },
                        },
                        responses: {
                              200: { description: "Autenticado com sucesso (retorna token JWT e dados sem senha)" },
                              401: { description: "Login ou senha inválidos" },
                        },
                  },
            },
            "/despachantes/autenticacao": {
                  post: {
                        tags: ["1. Autenticação"],
                        summary: "Autenticar Despachante (gera token JWT)",
                        security: [],
                        requestBody: {
                              required: true,
                              content: {
                                    "application/json": {
                                          example: { login: "despachante1", senha: "senha123" },
                                    },
                              },
                        },
                        responses: {
                              200: { description: "Autenticado com sucesso (retorna token JWT e dados sem senha)" },
                              401: { description: "Login ou senha inválidos" },
                        },
                  },
            },

            // ==========================================
            // 2. ADMINISTRADORES (APENAS ADMIN)
            // ==========================================
            "/administradores": {
                  get: {
                        tags: ["2. Administradores"],
                        summary: "Listar administradores com paginação (Apenas Administrador)",
                        parameters: [
                              { name: "pagina", in: "query", schema: { type: "integer", default: 1 } },
                              { name: "limite", in: "query", schema: { type: "integer", default: 10 } },
                        ],
                        responses: {
                              200: { description: "Lista paginada de administradores (sem senha)" },
                              ...respostasAuthPadrao,
                        },
                  },
            },
            "/administradores/{id}": {
                  put: {
                        tags: ["2. Administradores"],
                        summary: "Editar administrador (Apenas Administrador)",
                        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                        requestBody: {
                              required: true,
                              content: {
                                    "application/json": {
                                          example: { nome: "Admin Atualizado", email: "admin@quimiport.com" },
                                    },
                              },
                        },
                        responses: {
                              200: { description: "Administrador atualizado" },
                              404: { description: "Administrador não encontrado" },
                              409: { description: "Email já está em uso" },
                              ...respostasAuthPadrao,
                        },
                  },
                  delete: {
                        tags: ["2. Administradores"],
                        summary: "Excluir administrador (Apenas Administrador)",
                        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                        responses: {
                              200: { description: "Administrador excluído com sucesso" },
                              404: { description: "Administrador não encontrado" },
                              ...respostasAuthPadrao,
                        },
                  },
            },

            // ==========================================
            // 3. OPERADORES (APENAS ADMIN)
            // ==========================================
            "/operadores": {
                  post: {
                        tags: ["3. Operadores"],
                        summary: "Cadastrar operador (Apenas Administrador)",
                        requestBody: {
                              required: true,
                              content: {
                                    "application/json": {
                                          example: {
                                                nome: "Carlos Operador",
                                                email: "carlos@quimiport.com",
                                                login: "operador1",
                                                senha: "senha123",
                                          },
                                    },
                              },
                        },
                        responses: {
                              201: { description: "Operador cadastrado com sucesso (senha salva com hash)" },
                              400: { description: "Campos obrigatórios ausentes" },
                              409: { description: "Login ou email já cadastrado" },
                              ...respostasAuthPadrao,
                        },
                  },
                  get: {
                        tags: ["3. Operadores"],
                        summary: "Listar operadores com paginação e filtro por login (Apenas Administrador)",
                        parameters: [
                              { name: "pagina", in: "query", schema: { type: "integer", default: 1 } },
                              { name: "limite", in: "query", schema: { type: "integer", default: 10 } },
                              { name: "login", in: "query", schema: { type: "string" }, description: "Filtro por login" },
                        ],
                        responses: {
                              200: { description: "Lista paginada de operadores (sem senha)" },
                              ...respostasAuthPadrao,
                        },
                  },
            },
            "/operadores/{id}": {
                  put: {
                        tags: ["3. Operadores"],
                        summary: "Editar operador (Apenas Administrador)",
                        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                        requestBody: {
                              required: true,
                              content: {
                                    "application/json": {
                                          example: {
                                                nome: "Carlos Operador Silva",
                                                email: "carlos@quimiport.com",
                                                senha: "novasenha123",
                                          },
                                    },
                              },
                        },
                        responses: {
                              200: { description: "Operador atualizado com sucesso" },
                              404: { description: "Operador não encontrado" },
                              ...respostasAuthPadrao,
                        },
                  },
                  delete: {
                        tags: ["3. Operadores"],
                        summary: "Excluir operador (Apenas Administrador)",
                        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                        responses: {
                              200: { description: "Operador excluído com sucesso" },
                              404: { description: "Operador não encontrado" },
                              ...respostasAuthPadrao,
                        },
                  },
            },

            // ==========================================
            // 4. DESPACHANTES (OPERADOR OU ADMIN)
            // ==========================================
            "/despachantes": {
                  post: {
                        tags: ["4. Despachantes"],
                        summary: "Cadastrar despachante (Operador ou Administrador)",
                        requestBody: {
                              required: true,
                              content: {
                                    "application/json": {
                                          example: {
                                                nome: "Ana Despachante",
                                                email: "ana@quimiport.com",
                                                login: "despachante1",
                                                senha: "senha123",
                                          },
                                    },
                              },
                        },
                        responses: {
                              201: { description: "Despachante cadastrado com sucesso" },
                              409: { description: "Login ou email já cadastrado" },
                              ...respostasAuthPadrao,
                        },
                  },
                  get: {
                        tags: ["4. Despachantes"],
                        summary: "Listar despachantes com paginação e filtro por login (Operador ou Administrador)",
                        parameters: [
                              { name: "pagina", in: "query", schema: { type: "integer", default: 1 } },
                              { name: "limite", in: "query", schema: { type: "integer", default: 10 } },
                              { name: "login", in: "query", schema: { type: "string" }, description: "Filtro por login" },
                        ],
                        responses: {
                              200: { description: "Lista paginada de despachantes (sem senha)" },
                              ...respostasAuthPadrao,
                        },
                  },
            },
            "/despachantes/{id}": {
                  put: {
                        tags: ["4. Despachantes"],
                        summary: "Editar despachante (Operador ou Administrador)",
                        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                        requestBody: {
                              required: true,
                              content: {
                                    "application/json": {
                                          example: {
                                                nome: "Ana Despachante Souza",
                                                email: "ana@quimiport.com",
                                                senha: "novasenha123",
                                          },
                                    },
                              },
                        },
                        responses: {
                              200: { description: "Despachante atualizado com sucesso" },
                              404: { description: "Despachante não encontrado" },
                              ...respostasAuthPadrao,
                        },
                  },
                  delete: {
                        tags: ["4. Despachantes"],
                        summary: "Excluir despachante (Operador ou Administrador)",
                        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                        responses: {
                              200: { description: "Despachante excluído com sucesso" },
                              404: { description: "Despachante não encontrado" },
                              ...respostasAuthPadrao,
                        },
                  },
            },

            // ==========================================
            // 5. PRODUTOS QUÍMICOS
            // ==========================================
            "/produtos-quimicos": {
                  post: {
                        tags: ["5. Produtos Químicos"],
                        summary: "Cadastrar produto químico (Operador ou Administrador)",
                        requestBody: {
                              required: true,
                              content: {
                                    "application/json": {
                                          example: {
                                                nome: "Ácido Sulfúrico",
                                                descricao: "Ácido forte corrosivo de uso industrial",
                                                codigoONU: "ONU-1830",
                                                classeRisco: "CLASSE_8 - Corrossivos",
                                                grupoCompatibilidade: "Grupo B",
                                          },
                                    },
                              },
                        },
                        responses: {
                              201: { description: "Produto químico criado com sucesso" },
                              400: { description: "Erro de validação ou regra de negócio violada" },
                              ...respostasAuthPadrao,
                        },
                  },
                  get: {
                        tags: ["5. Produtos Químicos"],
                        summary: "Listar todos os produtos químicos (Despachante, Operador ou Administrador)",
                        responses: {
                              200: { description: "Lista de produtos químicos" },
                              ...respostasAuthPadrao,
                        },
                  },
            },
            "/produtos-quimicos/{id}": {
                  get: {
                        tags: ["5. Produtos Químicos"],
                        summary: "Buscar produto químico por ID (Despachante, Operador ou Administrador)",
                        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                        responses: {
                              200: { description: "Produto encontrado" },
                              400: { description: "Produto não encontrado" },
                              ...respostasAuthPadrao,
                        },
                  },
                  put: {
                        tags: ["5. Produtos Químicos"],
                        summary: "Atualizar produto químico (Operador ou Administrador)",
                        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                        requestBody: {
                              required: true,
                              content: {
                                    "application/json": {
                                          example: {
                                                nome: "Ácido Sulfúrico Concentrado 98%",
                                                descricao: "Descrição atualizada",
                                                codigoONU: "ONU-1830",
                                                classeRisco: "CLASSE_8 - Corrossivos",
                                                grupoCompatibilidade: "Grupo B",
                                          },
                                    },
                              },
                        },
                        responses: {
                              200: { description: "Produto atualizado com sucesso" },
                              400: { description: "Erro de validação ou produto não encontrado" },
                              ...respostasAuthPadrao,
                        },
                  },
            },
            "/produtos-quimicos/{id}/inativar": {
                  patch: {
                        tags: ["5. Produtos Químicos"],
                        summary: "Inativar logicamente produto químico (Operador ou Administrador)",
                        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                        responses: {
                              200: { description: "Produto inativado com sucesso" },
                              400: { description: "Produto não encontrado" },
                              ...respostasAuthPadrao,
                        },
                  },
            },

            // ==========================================
            // 6. CARGAS QUÍMICAS
            // ==========================================
            "/cargas-quimicas": {
                  post: {
                        tags: ["6. Cargas Químicas"],
                        summary: "Registrar nova carga química (Operador ou Administrador)",
                        requestBody: {
                              required: true,
                              content: {
                                    "application/json": {
                                          example: {
                                                codigoCarga: "CARGA-SANTOS-001",
                                                produtoId: "COLE_AQUI_O_ID_DO_PRODUTO",
                                                responsavelTecnicoId: "user-1",
                                                responsavelTecnicoNome: "Eng. João Silva",
                                                origemCarga: "Porto de Rotterdam",
                                                destinoCarga: "Porto de Santos",
                                                quantidade: 150,
                                                unidadeMedida: "Toneladas",
                                                documentacaoObrigatoria: "FISPQ-1830",
                                          },
                                    },
                              },
                        },
                        responses: {
                              201: { description: "Carga registrada com sucesso" },
                              400: { description: "Violação de regra de negócio" },
                              ...respostasAuthPadrao,
                        },
                  },
                  get: {
                        tags: ["6. Cargas Químicas"],
                        summary: "Listar todas as cargas químicas (Despachante, Operador ou Administrador)",
                        responses: {
                              200: { description: "Lista de cargas químicas" },
                              ...respostasAuthPadrao,
                        },
                  },
            },
            "/cargas-quimicas/{id}": {
                  get: {
                        tags: ["6. Cargas Químicas"],
                        summary: "Buscar carga química por ID (Despachante, Operador ou Administrador)",
                        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                        responses: {
                              200: { description: "Dados completos da carga química" },
                              400: { description: "Carga não encontrada" },
                              ...respostasAuthPadrao,
                        },
                  },
            },
            "/cargas-quimicas/{id}/status": {
                  patch: {
                        tags: ["6. Cargas Químicas"],
                        summary: "Atualizar status da carga (Operador ou Administrador)",
                        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                        requestBody: {
                              required: true,
                              content: {
                                    "application/json": {
                                          example: { novoStatus: "EM_ANALISE" },
                                    },
                              },
                        },
                        responses: {
                              200: { description: "Status alterado com sucesso" },
                              400: { description: "Transição proibida pela máquina de estados" },
                              ...respostasAuthPadrao,
                        },
                  },
            },
            "/cargas-quimicas/{id}/bloquear": {
                  patch: {
                        tags: ["6. Cargas Químicas"],
                        summary: "Bloquear carga química em inspeção (Operador ou Administrador)",
                        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                        requestBody: {
                              required: true,
                              content: {
                                    "application/json": {
                                          example: { motivo: "Vazamento identificado na válvula do container" },
                                    },
                              },
                        },
                        responses: {
                              200: { description: "Carga bloqueada com sucesso" },
                              400: { description: "Motivo ausente ou transição inválida" },
                              ...respostasAuthPadrao,
                        },
                  },
            },
            "/cargas-quimicas/{id}/liberar": {
                  patch: {
                        tags: ["6. Cargas Químicas"],
                        summary: "Liberar carga química (Operador ou Administrador)",
                        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                        responses: {
                              200: { description: "Carga liberada com sucesso" },
                              400: { description: "Documentação pendente ou status inválido" },
                              ...respostasAuthPadrao,
                        },
                  },
            },
            "/cargas-quimicas/{id}/cancelar": {
                  patch: {
                        tags: ["6. Cargas Químicas"],
                        summary: "Cancelar carga química (Operador ou Administrador)",
                        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                        requestBody: {
                              required: true,
                              content: {
                                    "application/json": {
                                          example: { motivo: "Cancelamento operacional solicitado pelo cliente" },
                                    },
                              },
                        },
                        responses: {
                              200: { description: "Carga cancelada com sucesso" },
                              400: { description: "Motivo não informado ou carga já finalizada" },
                              ...respostasAuthPadrao,
                        },
                  },
            },
            "/cargas-quimicas/{idCarga}/documentos/{idDocumento}/validar": {
                  patch: {
                        tags: ["6. Cargas Químicas"],
                        summary: "Validar documentação obrigatória da carga (Operador ou Administrador)",
                        parameters: [
                              { name: "idCarga", in: "path", required: true, schema: { type: "string" } },
                              { name: "idDocumento", in: "path", required: true, schema: { type: "string", default: "doc-1" } },
                        ],
                        responses: {
                              200: { description: "Documento validado com sucesso" },
                              400: { description: "Carga ou documento não encontrado" },
                              ...respostasAuthPadrao,
                        },
                  },
            },
      },
};
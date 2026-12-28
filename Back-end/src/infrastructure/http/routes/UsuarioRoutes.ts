// src/infrastructure/http/routes/UsuarioRoutes.ts
import { Router } from "express";
import { usuarioController } from "../../../Composition/container";
import { enumNivelAcesso } from "../../../domain/enums/enumNivelAcesso";
import { autenticarMiddleware } from "../../integrations/autenticarMiddleware";
import { autorizarPerfisMiddleware } from "../../integrations/autorizarPerfisMiddleware";

// ==========================================
// 1. ROTAS PARA ADMINISTRADORES
// ==========================================
const administradorRoutes = Router();

// Login do administrador (pública, para o Admin do seed gerar o JWT)
administradorRoutes.post(
      "/autenticacao",
      usuarioController.autenticar(enumNivelAcesso.ADMINISTRADOR)
);

administradorRoutes.get(
      "/",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.ADMINISTRADOR),
      usuarioController.listar(enumNivelAcesso.ADMINISTRADOR, false)
);

administradorRoutes.put(
      "/:id",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.ADMINISTRADOR),
      usuarioController.editar(enumNivelAcesso.ADMINISTRADOR, false)
);

administradorRoutes.delete(
      "/:id",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.ADMINISTRADOR),
      usuarioController.excluir(enumNivelAcesso.ADMINISTRADOR)
);

// ==========================================
// 2. ROTAS PARA OPERADORES
// ==========================================
const operadorRoutes = Router();

// Login de operador (pública)
operadorRoutes.post(
      "/autenticacao",
      usuarioController.autenticar(enumNivelAcesso.OPERADOR_PORTUARIO)
);

// Apenas administradores gerenciam operadores
operadorRoutes.post(
      "/",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.ADMINISTRADOR),
      usuarioController.cadastrar(enumNivelAcesso.OPERADOR_PORTUARIO)
);

operadorRoutes.get(
      "/",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.ADMINISTRADOR),
      usuarioController.listar(enumNivelAcesso.OPERADOR_PORTUARIO, true)
);

operadorRoutes.put(
      "/:id",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.ADMINISTRADOR),
      usuarioController.editar(enumNivelAcesso.OPERADOR_PORTUARIO, true)
);

operadorRoutes.delete(
      "/:id",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.ADMINISTRADOR),
      usuarioController.excluir(enumNivelAcesso.OPERADOR_PORTUARIO)
);

// ==========================================
// 3. ROTAS PARA DESPACHANTES
// ==========================================
const despachanteRoutes = Router();

// Login de despachante (pública)
despachanteRoutes.post(
      "/autenticacao",
      usuarioController.autenticar(enumNivelAcesso.DESPACHANTE)
);

// Operadores ou administradores gerenciam despachantes
despachanteRoutes.post(
      "/",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.OPERADOR_PORTUARIO),
      usuarioController.cadastrar(enumNivelAcesso.DESPACHANTE)
);

despachanteRoutes.get(
      "/",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.OPERADOR_PORTUARIO),
      usuarioController.listar(enumNivelAcesso.DESPACHANTE, true)
);

despachanteRoutes.put(
      "/:id",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.OPERADOR_PORTUARIO),
      usuarioController.editar(enumNivelAcesso.DESPACHANTE, true)
);

despachanteRoutes.delete(
      "/:id",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.OPERADOR_PORTUARIO),
      usuarioController.excluir(enumNivelAcesso.DESPACHANTE)
);

export { administradorRoutes, operadorRoutes, despachanteRoutes };
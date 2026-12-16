import { Router } from "express";
import { cargaController } from "../../../Composition/container";
import { enumNivelAcesso } from "../../../domain/enums/enumNivelAcesso";
import { autenticarMiddleware } from "../../integrations/autenticarMiddleware";
import { autorizarPerfisMiddleware } from "../../integrations/autorizarPerfisMiddleware";

const cargaRoutes = Router();

cargaRoutes.post(
      "/",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.OPERADOR_PORTUARIO),
      cargaController.registrarCarga
);
cargaRoutes.get(
      "/",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.DESPACHANTE),
      cargaController.listarCargas
);
cargaRoutes.get(
      "/:id",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.DESPACHANTE),
      cargaController.getCargaByID
);
cargaRoutes.patch(
      "/:id/status",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.OPERADOR_PORTUARIO),
      cargaController.atualizarStatusCarga
);
cargaRoutes.patch(
      "/:id/bloquear",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.OPERADOR_PORTUARIO),
      cargaController.bloquearCarga
);
cargaRoutes.patch(
      "/:id/liberar",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.OPERADOR_PORTUARIO),
      cargaController.liberarCarga
);
cargaRoutes.patch(
      "/:id/cancelar",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.OPERADOR_PORTUARIO),
      cargaController.cancelarCarga
);
cargaRoutes.patch(
      "/:idCarga/documentos/:idDocumento/validar",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.OPERADOR_PORTUARIO),
      cargaController.validarDocumentacao
);

export { cargaRoutes };
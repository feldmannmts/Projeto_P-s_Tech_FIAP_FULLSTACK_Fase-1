import { Router } from "express";
import { produtoController } from "../../../Composition/container";
import { enumNivelAcesso } from "../../../domain/enums/enumNivelAcesso";
import { autenticarMiddleware } from "../../integrations/autenticarMiddleware";
import { autorizarPerfisMiddleware } from "../../integrations/autorizarPerfisMiddleware";

const produtoRoutes = Router();

produtoRoutes.post(
      "/",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.OPERADOR_PORTUARIO),
      produtoController.cadastrarProduto
);
produtoRoutes.get(
      "/",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.DESPACHANTE),
      produtoController.listarProdutos
);
produtoRoutes.get(
      "/:id",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.DESPACHANTE),
      produtoController.buscarProdutoPorID
);
produtoRoutes.put(
      "/:id",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.OPERADOR_PORTUARIO),
      produtoController.atualizarProduto
);
produtoRoutes.patch(
      "/:id/inativar",
      autenticarMiddleware,
      autorizarPerfisMiddleware(enumNivelAcesso.OPERADOR_PORTUARIO),
      produtoController.inativarProduto
);

export { produtoRoutes };
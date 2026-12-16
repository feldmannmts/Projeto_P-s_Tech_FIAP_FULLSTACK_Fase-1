// src/infrastructure/integrations/autorizarPerfisMiddleware.ts
import { Request, Response, NextFunction } from "express";
import { enumNivelAcesso } from "../../domain/enums/enumNivelAcesso";
import { ValidarNivelAcesso } from "../../application/Use Cases/ValidarNivelAcesso";

const validarNivelAcesso = new ValidarNivelAcesso();

export function autorizarPerfisMiddleware(nivelMinimo: enumNivelAcesso) {
      return (req: Request, res: Response, next: NextFunction): void => {
            if (!req.usuario || !req.usuario.perfilUsuario) {
                  res.status(401).json({ erro: "Usuário não autenticado." });
                  return;
            }

            const temPermissao = validarNivelAcesso.executar(req.usuario.perfilUsuario, nivelMinimo);

            if (!temPermissao) {
                  res.status(403).json({
                        erro: "Acesso negado: seu perfil não possui nível de acesso suficiente para esta operação.",
                  });
                  return;
            }

            next();
      };
}
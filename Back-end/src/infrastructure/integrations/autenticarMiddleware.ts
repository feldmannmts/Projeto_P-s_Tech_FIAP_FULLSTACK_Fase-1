// src/infrastructure/integrations/autenticarMiddleware.ts
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { UsuarioOutputDTO } from "../../application/DTO/usuarioDTO";
import { IPerfilUsuario } from "../../domain/Entities/Domain Interfaces/IUsuario";

interface JwtPayloadUsuario {
      id: string;
      nome: string;
      email: string;
      login: string;
      perfilUsuario: IPerfilUsuario;
}

// Estende o Request do Express para que todos os Controllers e Middlewares reconheçam req.usuario
declare global {
      namespace Express {
            interface Request {
                  usuario?: UsuarioOutputDTO;
            }
      }
}

export function autenticarMiddleware(req: Request, res: Response, next: NextFunction): void {
      const authHeader = req.headers.authorization;

      if (!authHeader || !authHeader.startsWith("Bearer ")) {
            res.status(401).json({ erro: "Token de autenticação não informado ou mal formatado." });
            return;
      }

      const token = authHeader.split(" ")[1];
      const secret = process.env.JWT_SECRET || "quimiport_super_secret_fase3_2026";

      try {
            const decoded = jwt.verify(token, secret) as JwtPayloadUsuario;

            req.usuario = {
                  id: decoded.id,
                  nome: decoded.nome,
                  email: decoded.email,
                  login: decoded.login,
                  perfilUsuario: {
                        nomePerfil: decoded.perfilUsuario.nomePerfil,
                        descricaoPerfil: decoded.perfilUsuario.descricaoPerfil,
                        nivelAcesso: decoded.perfilUsuario.nivelAcesso,
                  },
            };

            next();
      } catch (_error) {
            res.status(401).json({ erro: "Token inválido ou expirado." });
      }
}
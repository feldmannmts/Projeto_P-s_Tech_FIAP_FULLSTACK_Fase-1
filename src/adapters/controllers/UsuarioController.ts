// src/adapters/controllers/UsuarioController.ts
import { Request, Response } from "express";
import { enumNivelAcesso } from "../../domain/enums/enumNivelAcesso";
import { CadastrarUsuario } from "../../application/Use Cases/Usuario/CadastrarUsuario";
import { ListarUsuarios } from "../../application/Use Cases/Usuario/ListarUsuarios";
import { EditarUsuario } from "../../application/Use Cases/Usuario/EditarUsuario";
import { ExcluirUsuario } from "../../application/Use Cases/Usuario/ExcluirUsuario";
import { AutenticarUsuario } from "../../application/Use Cases/Usuario/AutenticarUsuario";

export class UsuarioController {
      constructor(
            private cadastrarUsuarioUC: CadastrarUsuario,
            private listarUsuariosUC: ListarUsuarios,
            private editarUsuarioUC: EditarUsuario,
            private excluirUsuarioUC: ExcluirUsuario,
            private autenticarUsuarioUC: AutenticarUsuario
      ) {}

      private tratarErro(res: Response, error: any): Response {
            const msg: string = error?.message || "Erro interno no servidor.";

            if (msg.startsWith("NAO_AUTORIZADO:")) {
                  return res.status(401).json({ erro: msg.replace("NAO_AUTORIZADO:", "").trim() });
            }
            if (msg.startsWith("NAO_ENCONTRADO:")) {
                  return res.status(404).json({ erro: msg.replace("NAO_ENCONTRADO:", "").trim() });
            }
            if (msg.startsWith("CONFLITO:")) {
                  return res.status(409).json({ erro: msg.replace("CONFLITO:", "").trim() });
            }
            return res.status(400).json({ erro: msg });
      }

      public cadastrar = (nivelAlvo: enumNivelAcesso) => {
            return async (req: Request, res: Response): Promise<Response> => {
                  try {
                        const usuario = await this.cadastrarUsuarioUC.executar(req.body, nivelAlvo);
                        return res.status(201).json(usuario);
                  } catch (error: any) {
                        return this.tratarErro(res, error);
                  }
            };
      };

      public listar = (nivelAlvo: enumNivelAcesso, permitirFiltroLogin: boolean) => {
            return async (req: Request, res: Response): Promise<Response> => {
                  try {
                        const pagina = Number(req.query.pagina) || 1;
                        const limite = Number(req.query.limite) || 10;
                        const filtroLogin =
                              permitirFiltroLogin && typeof req.query.login === "string"
                                    ? req.query.login
                                    : undefined;

                        const resultado = await this.listarUsuariosUC.executar(
                              nivelAlvo,
                              pagina,
                              limite,
                              filtroLogin
                        );
                        return res.status(200).json(resultado);
                  } catch (error: any) {
                        return this.tratarErro(res, error);
                  }
            };
      };

      public editar = (nivelAlvo: enumNivelAcesso, permitirAlterarSenha: boolean) => {
            return async (req: Request, res: Response): Promise<Response> => {
                  try {
                        const { id } = req.params;
                        if (typeof id !== "string") {
                              return res.status(400).json({ erro: "ID inválido." });
                        }

                        const usuarioAtualizado = await this.editarUsuarioUC.executar(
                              id,
                              req.body,
                              nivelAlvo,
                              permitirAlterarSenha
                        );
                        return res.status(200).json(usuarioAtualizado);
                  } catch (error: any) {
                        return this.tratarErro(res, error);
                  }
            };
      };

      public excluir = (nivelAlvo: enumNivelAcesso) => {
            return async (req: Request, res: Response): Promise<Response> => {
                  try {
                        const { id } = req.params;
                        if (typeof id !== "string") {
                              return res.status(400).json({ erro: "ID inválido." });
                        }

                        await this.excluirUsuarioUC.executar(id, nivelAlvo);
                        return res.status(200).json({ mensagem: `Usuário ${id} excluído com sucesso.` });
                  } catch (error: any) {
                        return this.tratarErro(res, error);
                  }
            };
      };

      public autenticar = (nivelEsperado: enumNivelAcesso) => {
            return async (req: Request, res: Response): Promise<Response> => {
                  try {
                        const resultado = await this.autenticarUsuarioUC.executar(req.body, nivelEsperado);
                        return res.status(200).json(resultado);
                  } catch (error: any) {
                        return this.tratarErro(res, error);
                  }
            };
      };
}
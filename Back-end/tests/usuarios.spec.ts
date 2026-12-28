// tests/usuarios.spec.ts
import { beforeEach, describe, expect, jest, test } from "@jest/globals";
import { UsuarioRepositoryMemoria } from "../src/adapters/repositories/RepositorieMemoria";
import { CadastrarUsuario } from "../src/application/Use Cases/Usuario/CadastrarUsuario";
import { ListarUsuarios } from "../src/application/Use Cases/Usuario/ListarUsuarios";
import { EditarUsuario } from "../src/application/Use Cases/Usuario/EditarUsuario";
import { ExcluirUsuario } from "../src/application/Use Cases/Usuario/ExcluirUsuario";
import { AutenticarUsuario } from "../src/application/Use Cases/Usuario/AutenticarUsuario";
import { enumNivelAcesso } from "../src/domain/enums/enumNivelAcesso";
import { autenticarMiddleware } from "../src/infrastructure/integrations/autenticarMiddleware";
import { autorizarPerfisMiddleware } from "../src/infrastructure/integrations/autorizarPerfisMiddleware";

describe("QuimiPort Fase 3 - Usuários, Autenticação JWT e Autorização RBAC", () => {
      let usuarioRepo: UsuarioRepositoryMemoria;
      let cadastrarUC: CadastrarUsuario;
      let listarUC: ListarUsuarios;
      let editarUC: EditarUsuario;
      let excluirUC: ExcluirUsuario;
      let autenticarUC: AutenticarUsuario;

      beforeEach(() => {
            usuarioRepo = new UsuarioRepositoryMemoria();
            cadastrarUC = new CadastrarUsuario(usuarioRepo);
            listarUC = new ListarUsuarios(usuarioRepo);
            editarUC = new EditarUsuario(usuarioRepo);
            excluirUC = new ExcluirUsuario(usuarioRepo);
            autenticarUC = new AutenticarUsuario(usuarioRepo);
      });

      test("1. Deve cadastrar operador com senha hasheada e não expor senha no retorno", async () => {
            const operador = await cadastrarUC.executar(
                  {
                        nome: "Carlos Operador",
                        email: "carlos@quimiport.com",
                        login: "operador1",
                        senha: "minhaSenhaSecreta",
                  },
                  enumNivelAcesso.OPERADOR_PORTUARIO
            );

            expect(operador.id).toBeDefined();
            expect(operador.login).toBe("operador1");
            expect((operador as any).senha).toBeUndefined();

            // Confirma que no repositório a senha foi salva como hash (nunca texto puro)
            const salvoNoRepo = await usuarioRepo.buscarPorLogin("operador1");
            expect(salvoNoRepo?.senha).not.toBe("minhaSenhaSecreta");
            expect(salvoNoRepo?.senha.startsWith("$2")).toBe(true);
      });

      test("2. Deve impedir cadastro com login ou email duplicado", async () => {
            await cadastrarUC.executar(
                  { nome: "Op 1", email: "op1@quimiport.com", login: "op1", senha: "123" },
                  enumNivelAcesso.OPERADOR_PORTUARIO
            );

            await expect(
                  cadastrarUC.executar(
                        { nome: "Op 2", email: "op2@quimiport.com", login: "op1", senha: "456" },
                        enumNivelAcesso.OPERADOR_PORTUARIO
                  )
            ).rejects.toThrow("CONFLITO:");
      });

      test("3. Deve listar despachantes com paginação e filtro por login sem expor senha", async () => {
            await cadastrarUC.executar(
                  { nome: "Ana", email: "ana@qp.com", login: "desp_ana", senha: "123" },
                  enumNivelAcesso.DESPACHANTE
            );
            await cadastrarUC.executar(
                  { nome: "Bruno", email: "bruno@qp.com", login: "desp_bruno", senha: "123" },
                  enumNivelAcesso.DESPACHANTE
            );
            await cadastrarUC.executar(
                  { nome: "Carla", email: "carla@qp.com", login: "desp_carla", senha: "123" },
                  enumNivelAcesso.DESPACHANTE
            );

            const paginado = await listarUC.executar(enumNivelAcesso.DESPACHANTE, 1, 2);
            expect(paginado.itens).toHaveLength(2);
            expect(paginado.total).toBe(3);
            expect(paginado.totalPaginas).toBe(2);
            expect((paginado.itens[0] as any).senha).toBeUndefined();

            const filtrado = await listarUC.executar(enumNivelAcesso.DESPACHANTE, 1, 10, "bruno");
            expect(filtrado.itens).toHaveLength(1);
            expect(filtrado.itens[0].login).toBe("desp_bruno");
      });

      test("4. Deve editar e excluir um operador com sucesso", async () => {
            const op = await cadastrarUC.executar(
                  { nome: "Antigo", email: "antigo@qp.com", login: "op_edit", senha: "123" },
                  enumNivelAcesso.OPERADOR_PORTUARIO
            );

            const editado = await editarUC.executar(
                  op.id,
                  { nome: "Novo Nome", senha: "novaSenha456" },
                  enumNivelAcesso.OPERADOR_PORTUARIO,
                  true
            );
            expect(editado.nome).toBe("Novo Nome");

            await excluirUC.executar(op.id, enumNivelAcesso.OPERADOR_PORTUARIO);
            expect(await usuarioRepo.buscarPorId(op.id)).toBeNull();
      });

      test("5. Deve autenticar operador gerando JWT válido e rejeitar senha incorreta", async () => {
            await cadastrarUC.executar(
                  { nome: "Op Auth", email: "auth@qp.com", login: "op_auth", senha: "senhaCorreta" },
                  enumNivelAcesso.OPERADOR_PORTUARIO
            );

            const loginOk = await autenticarUC.executar(
                  { login: "op_auth", senha: "senhaCorreta" },
                  enumNivelAcesso.OPERADOR_PORTUARIO
            );
            expect(loginOk.token).toBeDefined();
            expect(loginOk.usuario.login).toBe("op_auth");
            expect((loginOk.usuario as any).senha).toBeUndefined();

            await expect(
                  autenticarUC.executar(
                        { login: "op_auth", senha: "senhaErrada" },
                        enumNivelAcesso.OPERADOR_PORTUARIO
                  )
            ).rejects.toThrow("NAO_AUTORIZADO:");
      });

      test("6. Middlewares devem retornar 401 sem token, 403 para Despachante em rota de Operador e liberar quando autorizado", async () => {
            await cadastrarUC.executar(
                  { nome: "Desp", email: "desp@qp.com", login: "desp1", senha: "123" },
                  enumNivelAcesso.DESPACHANTE
            );
            const { token } = await autenticarUC.executar(
                  { login: "desp1", senha: "123" },
                  enumNivelAcesso.DESPACHANTE
            );

            const criarResMock = () => {
                  const res: any = {};
                  res.status = jest.fn().mockReturnValue(res);
                  res.json = jest.fn().mockReturnValue(res);
                  return res;
            };

            // Sem token -> 401
            const res401 = criarResMock();
            const next401 = jest.fn();
            autenticarMiddleware({ headers: {} } as any, res401, next401);
            expect(res401.status).toHaveBeenCalledWith(401);
            expect(next401).not.toHaveBeenCalled();

            // Com token de Despachante -> autentica (next chamado) e popula req.usuario
            const reqDesp: any = { headers: { authorization: `Bearer ${token}` } };
            const resAuth = criarResMock();
            const nextAuth = jest.fn();
            autenticarMiddleware(reqDesp, resAuth, nextAuth);
            expect(nextAuth).toHaveBeenCalled();
            expect(reqDesp.usuario.perfilUsuario.nivelAcesso).toBe(enumNivelAcesso.DESPACHANTE);

            // Despachante tentando rota que exige OPERADOR_PORTUARIO -> 403
            const res403 = criarResMock();
            const next403 = jest.fn();
            autorizarPerfisMiddleware(enumNivelAcesso.OPERADOR_PORTUARIO)(reqDesp, res403, next403);
            expect(res403.status).toHaveBeenCalledWith(403);
            expect(next403).not.toHaveBeenCalled();

            // Despachante acessando rota de consulta (DESPACHANTE) -> liberado
            const res200 = criarResMock();
            const next200 = jest.fn();
            autorizarPerfisMiddleware(enumNivelAcesso.DESPACHANTE)(reqDesp, res200, next200);
            expect(next200).toHaveBeenCalled();
      });
});
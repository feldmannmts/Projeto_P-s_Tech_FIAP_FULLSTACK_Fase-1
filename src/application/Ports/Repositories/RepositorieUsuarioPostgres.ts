import { pool } from "../../../infrastructure/database/connection";
import { IUsuarioRepository, ListaPaginadaUsuarios } from "../../../adapters/repositories/RepositorieUsuarios";
import { IUsuario } from "../../../domain/Entities/Domain Interfaces/IUsuario";
import { enumNivelAcesso } from "../../../domain/enums/enumNivelAcesso";

export class UsuarioRepositoryPostgres implements IUsuarioRepository {
      async salvar(usuario: IUsuario): Promise<void> {
            await pool.query(
                  `INSERT INTO usuarios
                  (id, nome, email, login, senha_hash, nome_perfil, descricao_perfil, nivel_acesso)
                  VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
                  [
                        usuario.id,
                        usuario.nome,
                        usuario.email,
                        usuario.login,
                        usuario.senha,
                        usuario.perfilUsuario.nomePerfil,
                        usuario.perfilUsuario.descricaoPerfil,
                        usuario.perfilUsuario.nivelAcesso,
                  ]
            );
      }

      async buscarPorId(id: string): Promise<IUsuario | null> {
            const res = await pool.query(`SELECT * FROM usuarios WHERE id = $1`, [id]);
            if (res.rows.length === 0) return null;
            return this.mapearLinhaParaUsuario(res.rows[0]);
      }

      async buscarPorLogin(login: string): Promise<IUsuario | null> {
            const res = await pool.query(`SELECT * FROM usuarios WHERE login = $1`, [login]);
            if (res.rows.length === 0) return null;
            return this.mapearLinhaParaUsuario(res.rows[0]);
      }

      async buscarPorEmail(email: string): Promise<IUsuario | null> {
            const res = await pool.query(`SELECT * FROM usuarios WHERE email = $1`, [email]);
            if (res.rows.length === 0) return null;
            return this.mapearLinhaParaUsuario(res.rows[0]);
      }

      async listarPorNivel(
            nivelAcesso: enumNivelAcesso,
            pagina: number,
            limite: number,
            filtroLogin?: string
      ): Promise<ListaPaginadaUsuarios> {
            const offset = (pagina - 1) * limite;
            const params: any[] = [nivelAcesso];
            let whereClause = `WHERE nivel_acesso = $1`;

            if (filtroLogin && filtroLogin.trim() !== "") {
                  params.push(`%${filtroLogin.trim()}%`);
                  whereClause += ` AND login ILIKE $${params.length}`;
            }

            const countRes = await pool.query(
                  `SELECT COUNT(*) AS total FROM usuarios ${whereClause}`,
                  params
            );
            const total = Number(countRes.rows[0].total);

            const dataParams = [...params, limite, offset];
            const res = await pool.query(
                  `SELECT id, nome, email, login, nome_perfil, descricao_perfil, nivel_acesso
                  FROM usuarios ${whereClause}
                  ORDER BY data_criacao DESC
                  LIMIT $${dataParams.length - 1} OFFSET $${dataParams.length}`,
                  dataParams
            );

            return {
                  itens: res.rows.map((row) => this.mapearLinhaParaUsuario(row)),
                  total,
                  pagina,
                  limite,
            };
      }

      async atualizar(usuario: IUsuario): Promise<void> {
            await pool.query(
                  `UPDATE usuarios
                  SET nome = $1, email = $2, senha_hash = $3, data_atualizacao = CURRENT_TIMESTAMP
                  WHERE id = $4`,
                  [usuario.nome, usuario.email, usuario.senha, usuario.id]
            );
      }

      async excluir(id: string): Promise<void> {
            await pool.query(`DELETE FROM usuarios WHERE id = $1`, [id]);
      }

      private mapearLinhaParaUsuario(row: any): IUsuario {
            return {
                  id: row.id,
                  nome: row.nome,
                  email: row.email,
                  login: row.login,
                  senha: row.senha_hash || "",
                  perfilUsuario: {
                        nomePerfil: row.nome_perfil,
                        descricaoPerfil: row.descricao_perfil,
                        nivelAcesso: Number(row.nivel_acesso) as enumNivelAcesso,
                  },
            };
      }
}
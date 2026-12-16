import { ICargaRepository } from "../../application/Ports/Repositories/RepositorieCarga";
import { IProdutoRepository } from "../../application/Ports/Repositories/RepositorieProduto";
import { ICargaQuimica } from "../../domain/Entities/Domain Interfaces/ICargaQuimica";
import { IProdutoQuimico } from "../../domain/Entities/Domain Interfaces/IProdutoQuimico";
import { IUsuarioRepository, ListaPaginadaUsuarios } from "./RepositorieUsuarios";
import { IUsuario } from "../../domain/Entities/Domain Interfaces/IUsuario";
import { enumNivelAcesso } from "../../domain/enums/enumNivelAcesso";

export class ProdutoRepositoryMemoria implements IProdutoRepository {
      private produtos: IProdutoQuimico[] = [];

      async salvar(produto: IProdutoQuimico): Promise<void> {
            this.produtos.push(produto);
      }
      async buscarPorId(id: string): Promise<IProdutoQuimico | null> {
            return this.produtos.find(p => p.id === id) || null;
      }
      async listar(): Promise<IProdutoQuimico[]> {
            return [...this.produtos];
      }
      async atualizar(produto: IProdutoQuimico): Promise<void> {
            const index = this.produtos.findIndex(p => p.id === produto.id);
            if (index !== -1) this.produtos[index] = produto;
      }
}


export class CargaQuimicaRepositoryMemoria implements ICargaRepository {
      private carga: ICargaQuimica[] = [];

      async salvar(produto: ICargaQuimica): Promise<void> {
            this.carga.push(produto);
      }
      async buscarPorId(id: string): Promise<ICargaQuimica | null> {
            return this.carga.find(p => p.id === id) || null;
      }
      async listar(): Promise<ICargaQuimica[]> {
            return [...this.carga];
      }
      async atualizar(_carga: ICargaQuimica): Promise<void> {
            const index = this.carga.findIndex(p => p.id === _carga.id);
            if (index !== -1) this.carga[index] = _carga;
      }
}

export class UsuarioRepositoryMemoria implements IUsuarioRepository {
      private usuarios: IUsuario[] = [];

      async salvar(usuario: IUsuario): Promise<void> {
            this.usuarios.push(usuario);
      }

      async buscarPorId(id: string): Promise<IUsuario | null> {
            return this.usuarios.find((u) => u.id === id) || null;
      }

      async buscarPorLogin(login: string): Promise<IUsuario | null> {
            return this.usuarios.find((u) => u.login === login) || null;
      }

      async buscarPorEmail(email: string): Promise<IUsuario | null> {
            return this.usuarios.find((u) => u.email === email) || null;
      }

      async listarPorNivel(
            nivelAcesso: enumNivelAcesso,
            pagina: number,
            limite: number,
            filtroLogin?: string
      ): Promise<ListaPaginadaUsuarios> {
            let filtrados = this.usuarios.filter(
                  (u) => u.perfilUsuario.nivelAcesso === nivelAcesso
            );

            if (filtroLogin && filtroLogin.trim() !== "") {
                  const termo = filtroLogin.trim().toLowerCase();
                  filtrados = filtrados.filter((u) => u.login.toLowerCase().includes(termo));
            }

            const total = filtrados.length;
            const inicio = (pagina - 1) * limite;
            const itens = filtrados.slice(inicio, inicio + limite);

            return { itens, total, pagina, limite };
      }

      async atualizar(usuario: IUsuario): Promise<void> {
            const idx = this.usuarios.findIndex((u) => u.id === usuario.id);
            if (idx !== -1) {
                  this.usuarios[idx] = usuario;
            }
      }

      async excluir(id: string): Promise<void> {
            this.usuarios = this.usuarios.filter((u) => u.id !== id);
      }
}
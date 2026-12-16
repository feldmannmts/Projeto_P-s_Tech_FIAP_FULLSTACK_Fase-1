// src/application/Ports/Repositories/RepositorieUsuario.ts
import { IUsuario } from "../../domain/Entities/Domain Interfaces/IUsuario";
import { enumNivelAcesso } from "../../domain/enums/enumNivelAcesso";

export interface ListaPaginadaUsuarios {
      itens: IUsuario[];
      total: number;
      pagina: number;
      limite: number;
}

export interface IUsuarioRepository {
      salvar(usuario: IUsuario): Promise<void>;
      buscarPorId(id: string): Promise<IUsuario | null>;
      buscarPorLogin(login: string): Promise<IUsuario | null>;
      buscarPorEmail(email: string): Promise<IUsuario | null>;
      listarPorNivel(
            nivelAcesso: enumNivelAcesso,
            pagina: number,
            limite: number,
            filtroLogin?: string
      ): Promise<ListaPaginadaUsuarios>;
      atualizar(usuario: IUsuario): Promise<void>;
      excluir(id: string): Promise<void>;
}
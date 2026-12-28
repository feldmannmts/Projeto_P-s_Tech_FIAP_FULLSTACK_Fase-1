import { IUsuario, IPerfilUsuario } from "../../domain/Entities/Domain Interfaces/IUsuario";

export class UsuarioOutputDTO {
      id: string;
      nome: string;
      email: string;
      login: string;
      perfilUsuario: IPerfilUsuario;

      constructor(usuario: IUsuario) {
            this.id = usuario.id;
            this.nome = usuario.nome;
            this.email = usuario.email;
            this.login = usuario.login;
            this.perfilUsuario = {
                  nomePerfil: usuario.perfilUsuario.nomePerfil,
                  descricaoPerfil: usuario.perfilUsuario.descricaoPerfil,
                  nivelAcesso: usuario.perfilUsuario.nivelAcesso,
            };
      }
}

export interface CadastrarUsuarioInputDTO {
      nome: string;
      email: string;
      login: string;
      senha: string;
}

export interface EditarUsuarioInputDTO {
      nome?: string;
      email?: string;
      senha?: string;
}

export interface AutenticarUsuarioInputDTO {
      login: string;
      senha: string;
}

export interface ListaPaginadaUsuariosOutputDTO {
      itens: UsuarioOutputDTO[];
      total: number;
      pagina: number;
      limite: number;
      totalPaginas: number;
}

export interface AutenticarUsuarioOutputDTO {
      token: string;
      usuario: UsuarioOutputDTO;
}
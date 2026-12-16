import {IPerfilUsuario, IUsuario} from "./Domain Interfaces/IUsuario";
import { enumNivelAcesso } from "../enums/enumNivelAcesso";
import crypto from "crypto";

export class UsuarioData implements IUsuario {
      id = '';
      nome = '';
      login: string;
      perfilUsuario: IPerfilUsuario;
      email = '';
      senha = '';

      constructor(
            _nome: string,
            _email: string,
            _login: string,
            _senha: string,
            _perfilUsuario: IPerfilUsuario,
            _id?: string,
      ) {
            this.id = _id || crypto.randomUUID();
            this.nome = _nome;
            this.email = _email;
            this.login = _login;
            this.senha = _senha;
            this.perfilUsuario = _perfilUsuario;
      }
}


export class PerfilUsuario implements IPerfilUsuario {
      nomePerfil = '';
      descricaoPerfil = '';
      nivelAcesso = enumNivelAcesso.ADMINISTRADOR;

      constructor(_nomePerfil: string, _descricaoPerfil: string, _nivelAcesso: enumNivelAcesso) {
            this.nomePerfil = _nomePerfil;
            this.descricaoPerfil = _descricaoPerfil;
            this.nivelAcesso = _nivelAcesso;
      }
}
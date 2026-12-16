import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { IUsuarioRepository } from "../../../adapters/repositories/RepositorieUsuarios";
import { enumNivelAcesso } from "../../../domain/enums/enumNivelAcesso";
import {
      AutenticarUsuarioInputDTO,
      AutenticarUsuarioOutputDTO,
      UsuarioOutputDTO,
} from "../../DTO/usuarioDTO";

export class AutenticarUsuario {
      constructor(private _usuarioRepository: IUsuarioRepository) {}

      public async executar(
            dto: AutenticarUsuarioInputDTO,
            nivelEsperado: enumNivelAcesso
      ): Promise<AutenticarUsuarioOutputDTO> {
            if (!dto.login || !dto.senha) {
                  throw new Error("NAO_AUTORIZADO: Login e senha são obrigatórios.");
            }

            const usuario = await this._usuarioRepository.buscarPorLogin(dto.login);

            if (!usuario || usuario.perfilUsuario.nivelAcesso !== nivelEsperado) {
                  throw new Error("NAO_AUTORIZADO: Login ou senha inválidos.");
            }

            const senhaValida = await bcrypt.compare(dto.senha, usuario.senha);
            if (!senhaValida) {
                  throw new Error("NAO_AUTORIZADO: Login ou senha inválidos.");
            }

            const usuarioSeguro = new UsuarioOutputDTO(usuario);
            const secret = process.env.JWT_SECRET || "quimiport_super_secret_fase3_2026";
            const expiresIn = (process.env.JWT_EXPIRES_IN || "8h") as jwt.SignOptions["expiresIn"];

            const token = jwt.sign(
                  {
                        id: usuarioSeguro.id,
                        nome: usuarioSeguro.nome,
                        email: usuarioSeguro.email,
                        login: usuarioSeguro.login,
                        perfilUsuario: usuarioSeguro.perfilUsuario,
                  },
                  secret,
                  { expiresIn }
            );

            return { token, usuario: usuarioSeguro };
      }
}
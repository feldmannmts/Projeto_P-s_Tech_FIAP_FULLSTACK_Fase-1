import bcrypt from "bcryptjs";
import { IUsuarioRepository } from "../../../adapters/repositories/RepositorieUsuarios";
import { enumNivelAcesso } from "../../../domain/enums/enumNivelAcesso";
import { EditarUsuarioInputDTO, UsuarioOutputDTO } from "../../DTO/usuarioDTO";

export class EditarUsuario {
      constructor(private _usuarioRepository: IUsuarioRepository) {}

      public async executar(
            id: string,
            dto: EditarUsuarioInputDTO,
            nivelAlvo: enumNivelAcesso,
            permitirAlterarSenha: boolean
      ): Promise<UsuarioOutputDTO> {
            const usuario = await this._usuarioRepository.buscarPorId(id);

            if (!usuario || usuario.perfilUsuario.nivelAcesso !== nivelAlvo) {
                  throw new Error("NAO_ENCONTRADO: Usuário não encontrado.");
            }

            if (dto.email && dto.email !== usuario.email) {
                  const emailEmUso = await this._usuarioRepository.buscarPorEmail(dto.email);
                  if (emailEmUso && emailEmUso.id !== usuario.id) {
                        throw new Error("CONFLITO: Este email já está em uso por outro usuário.");
                  }
                  usuario.email = dto.email;
            }

            if (dto.nome && dto.nome.trim() !== "") {
                  usuario.nome = dto.nome;
            }

            if (permitirAlterarSenha && dto.senha && dto.senha.trim() !== "") {
                  usuario.senha = await bcrypt.hash(dto.senha, 10);
            }

            await this._usuarioRepository.atualizar(usuario);
            return new UsuarioOutputDTO(usuario);
      }
}
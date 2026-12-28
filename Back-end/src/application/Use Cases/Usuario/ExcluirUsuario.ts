import { IUsuarioRepository } from "../../../adapters/repositories/RepositorieUsuarios";
import { enumNivelAcesso } from "../../../domain/enums/enumNivelAcesso";

export class ExcluirUsuario {
      constructor(private _usuarioRepository: IUsuarioRepository) {}

      public async executar(id: string, nivelAlvo: enumNivelAcesso): Promise<void> {
            const usuario = await this._usuarioRepository.buscarPorId(id);

            if (!usuario || usuario.perfilUsuario.nivelAcesso !== nivelAlvo) {
                  throw new Error("NAO_ENCONTRADO: Usuário não encontrado.");
            }

            await this._usuarioRepository.excluir(id);
      }
}